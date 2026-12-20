# Независимая предметная проверка контента — рабочий журнал

**Дата выполнения:** 2026-12-20 UTC (дата среды). **HEAD при старте:** `7b1ffd1`; после `git fetch origin` актуальный `origin/main` и PR-ветка также указывали на `7b1ffd1` — более свежего изменения не обнаружено.

## Доступность и метод

- Интернет: страницы документации доступны через Arena page fetch; этот механизм не равен произвольному исходящему доступу из shell.
- Официальные источники реально изучены в этом проходе: Python Sorting HOWTO, pandas merge guide, NumPy broadcasting guide, NIST confidence intervals, Microsoft Research ExP alerting, Microsoft Support XLOOKUP. Подтверждены только относящиеся к ним утверждения.
- Python 3.11.2; после первоначального отсутствия библиотек созданы временное окружение вне репозитория и установлен набор: pandas 3.1.2, NumPy 2.4.6, DuckDB 2.0.1. PostgreSQL server/client в PATH не найден. DuckDB результаты ниже проверяют совместимые базовые семантики, но не доказывают PostgreSQL-специфичное поведение.
- JSON Schema: `content/schemas/question.schema.json`; банк разбит по категориям `content/questions/*/questions.json`; статус в `reviewStatus`; подробная база — `content/theory/core.json`.
- Автоматический `content:audit` — структурный, не экспертный. Ни второму человеку, ни независимому субагенту задания не передавались. Следовательно, этот AI-проход нельзя называть человеческой или независимой рецензией.

## Проверенные утверждения, источники и исполнение

| ID / область | Самостоятельный вывод и доказательство | Результат / предел |
|---|---|---|
| `python-alias-001` | Исполнено Python 3.11.2: `[1, 2]`; присваивание alias сохраняет ссылку на mutable list | Корректен; соответствует исходному ключу |
| `python-list-comprehension-output-001` | Исполнено Python 3.11.2: `[6]` | Корректен |
| `python-stable-sort-key-001` | Исполнено: `B, A, C`; Python HOWTO гарантирует стабильность сортировки | Корректен; был pending, но пока не повышается до независимо verified |
| `pandas-merge-inner-001` | pandas 3.1.2: inner merge для ключей [1,2] и [2,3] даёт 1 строку | Корректен для заданных уникальных ключей |
| `pandas-merge-duplicate-keys-001` | pandas 3.1.2: 2×3 совпадающих строк дают 6 строк | Корректен по кратности; явно разграничивать это не-unique key case |
| `pandas-groupby-agg-count-001` | pandas 3.1.2: `Series([10, NaN, 20]).mean()` → 15.0 при default skipna | Корректен |
| `pandas-loc-slice-inclusive-001` | pandas 3.1.2: `.loc[20:30]` на упорядоченных метках 10,20,30,40 выбирает 2 значения | Корректен в указанном условии |
| `numpy-broadcasting-output-001` | NumPy 2.4.6: форма результата `(2, 3)`, значения `[[11,22,33],[14,25,36]]`; официальный гайд подтверждает trailing-axis rules | Корректен |
| SQL `sql-count-null-001`, `sql-join-multiplicity-001`, `sql-union-all-semantics-001` | DuckDB 2.0.1: `(COUNT(*),COUNT(x))=(3,2)`, join multiplicity=2, UNION ALL count=2 | Совместимый SQL-подтест; не PostgreSQL-специфичная сертификация |
| SQL `sql-lag-previous-row-001` | DuckDB 2.0.1: для day=2 `LAG(value)=5` | Корректен в проверенном общем синтаксисе; источник PostgreSQL window docs ещё требует сверки |
| SQL `sql-window-frame-peers-001` | DuckDB 2.0.1: peers с day=1 получили сумму 5, day=2 — 9 | Подтверждает интуицию, но не заявляется как самостоятельное доказательство PostgreSQL 19 default-frame semantics |
| `statistics-ci-interpretation-001`, `statistics-ci-zero-interpretation-001`, `statistics-confidence-interval` | NIST описывает долгосрочное покрытие: при повторении процедуры 95% интервалов покрывают параметр; интерпретация «после наблюдения параметр имеет вероятность 95% внутри» неверна в частотном подходе | Утверждения о покрытии подтверждены; точность всех остальных CI методов не проверена |
| `excel-lookup` theory | Официальный XLOOKUP: match_mode ±1 = exact then next smaller/larger; binary search_mode ±2 требует сортировки. Старый текст приписывал sorting requirement approximate match общим образом | Найдена и исправлена содержательная неточность: ограничение касается binary search mode; theory возвращена в pending до повторной полной проверки |
| `ab-srm-001`, `ab-srm`, `ab-testing-design` | Microsoft Research описывает SRM alert по статистически значимому отклонению наблюдаемой доли назначенных единиц от настроенного ratio и диагностику assignment/ID | Поддерживает рекомендованную первичную диагностику. Один blog article не подтверждает все generalizations о тест-дизайне |

## Полный охват 50 вопросов и 24 материалов

На начало прохода было 50 вопросов: 35 `verified`, 15 `pending`; и 24 theory items. Переход к проверке выполнен с выборочным открытием условий/ключей и исполнением указанных тестов, но полный line-by-line checklist каждого пункта (все distractors, hint, level, source claim и все 24 статьи) в этом ограниченном проходе **не завершён**. Не фиксирую фиктивные per-item выводы и не переписываю авторский статус как результат независимого человека. Пятнадцать ранее pending-вопросов остаются pending; исходные 35 verified здесь не трактуются как независимо переподтверждённые. Остальные вопросные IDs находятся в `content/questions/*/questions.json`; соответствующие связанные теории — в `content/theory/core.json`.

## Следующий обязательный контроль

1. Завершить item-level review всех 50 вопросов и каждого из 24 материалов: отдельно сверить все optionExplanations, подсказки, сложность, версию, стабильность ID, источники и практический контекст.
2. Проверить PostgreSQL-only query/window behavior именно PostgreSQL 19 (не переносить вывод DuckDB автоматически), p-value/type-I claims, A/B unit/interference, multiple comparisons, остановку, метрики и SQL edge cases.
3. Перепроверить исправленную Excel theory, зафиксировать её новую проверку и решить, подходит ли теория к уровню приложения.
4. Создать `npm run content:check-links`, классифицирующий HTTP ошибки, TLS/сетевые недоступности и доказанные 404 отдельно.
5. После завершения review расширять тематические счётчики до целевого распределения 100; новые задания создавать pending до второго независимого прохода.
