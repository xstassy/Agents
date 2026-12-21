# Фирменная система: Абилка

- Русское название: «Абилка», wordmark: **А/Билка**, компактный знак: **А/Б**.
- English name: **ABility**, wordmark: **A/Bility**, compact mark: **A/B**.
- Слоганы: «Прокачивай навыки аналитика.» / “Level up your data skills.”
- Технический идентификатор: `abilka`.
- Источник брендовых строк: `src/config/brand.ts`; не вводить названия вручную в новых компонентах.
- Логотипы: `public/brand/wordmark-ru.svg`, `wordmark-en.svg`, `mark.svg`, `mark-mono.svg`; favicon — `/favicon.svg`.
- Палитра сохраняет прежние CSS variables, фирменный slash accent использует синий accent token.
- Локальные данные не затронуты: ключ localStorage `dql-progress` оставлен намеренно для обратной совместимости, экспорт получил имя `abilka-progress.json`. Не удаляйте и не переименовывайте его без миграции.
- GitHub repo и Pages base path `/Agents/` не переименованы.
- PWA manifest заявлен с SVG app icons; бинарные PNG варианты пока не созданы. Фактическая installability не проверялась.
