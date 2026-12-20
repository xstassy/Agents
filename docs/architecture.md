# Архитектура

## Слои

- `src/config/brand.ts`: брендовые метаданные и локализованные строки. `src/config/achievements.ts`: доступные условия достижений.
- `content/questions/verified.json`: статичный version-controlled банк; `src/types/content.ts` — тип вопроса; `scripts/validate-content.mjs` — структурная проверка, не предметная рецензия.
- `src/lib/clock.ts`: чистая timestamp модель длительности/паузы/countdown. UI interval только обновляет отображение; авторитетное время рассчитывается по start/pause timestamps.
- `src/lib/training.ts`: фильтрация, проверка числового/множественного/порядкового ответа и статистика сессии.
- `src/components/TrainingEngine.tsx`: UI настройки, сессии, восстановления, истории и итогов.
- `src/lib/localData.ts`: validate/merge прежнего экспорта прогресса.

## Хранение

Существующий `localStorage` key `dql-progress` остаётся источником прежнего профиля/попыток/закладок ради обратной совместимости. Его нельзя менять или удалять без миграции. Настройки тренировок и незавершённая/завершённая история находятся в `abilka-training-settings-v1`, `abilka-active-session-v1`, `abilka-session-history-v1`. Это компактный JSON local-first MVP, не IndexedDB; объём следует мигрировать на IndexedDB до большого контентного банка.

Тренировка immutable по ID/версии вопроса в сохранённой истории. В текущих попытках callback записывает ID, correctness и timestamp; session record отдельно хранит answer, outcome, seconds, hints, firstTry. Гость не требует сети. Cloud sync пока не существует.

## Таймер

`ClockState` держит `startedAt`, `questionStartedAt`, `pausedAt`, общий accumulated pause, baseline паузы вопроса и frozen question time. `snapshotClock(now)` вычисляет active session time (включает explanation), чистое время конкретного ответа и остатки. Реальная отметка времени — источник истины, interval — только UI refresh. Скрытая вкладка учитывается прошедшим wall clock; ручная пауза исключается. Reload восстанавливает timestamps. Countdown clamp к нулю; callback за ответ защищён key `sessionId:index` от повторной фиксации.

## Проверка ответов и ограничения

Чистые проверки разделены от React для unit-тестов. Сейчас интерфейс умеет single/multiple choice, true/false как choice, numeric, accepted text/fill, matching на выборе элементов и ordering по последовательности кликов, а code-output/code-error как choice. В текущем банке реально представлены только single choice, code-output, numeric, multiple choice и ordering. SQL/Python код не выполняется в sandbox.

## Деплой

Vite static build; Pages base `/Agents/` сохранён. GitHub Actions CI/Pages настроены, но публикация зависит от настроек репозитория. Нет серверных secrets в client bundle.
