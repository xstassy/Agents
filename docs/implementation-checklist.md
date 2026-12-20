# Реестр обязательных функций

`DONE` не назначается без фактической проверки. Статусы на конец текущей итерации Release 0.2.

| ID | Модуль | Требование / критерий приёмки | Приоритет | Реализация | Тестирование | Зависимости | Ограничения |
|---|---|---|---|---|---|---|---|
| CORE-01 | Бренд | Названия, слоган, favicon, metadata и экспорт соответствуют brand config | P0 | IMPLEMENTED | TESTED build | brand config | Нужна визуальная проверка браузера |
| CORE-02 | Гость/storage | Прогресс не требует аккаунта; прошлый `dql-progress` сохраняется | P0 | IMPLEMENTED | TESTED unit/integration | localStorage | Пока не IndexedDB |
| CORE-03 | Профиль/cloud | Регистрация, профиль, синхронизация устройств | P1 | NOT_STARTED | NOT_STARTED | Supabase/RLS | Backend не настроен |
| CORE-04 | Диагностика | Быстрая/полная, адаптивная, пропускаемая | P1 | NOT_STARTED | NOT_STARTED | Банк, skills model | Нет достаточного банка |
| CORE-05 | Уровни/компетенции | Шесть проф уровней, skill-wise confidence, no false claims | P1 | IN_PROGRESS | NOT_STARTED | Диагностика и calibrated content | UI пока показывает неоценённый уровень |
| CORE-06 | Тренировка/settings | Фильтры category/topic/level/source/type; фактическое число; не запускать недоступное количество | P0 | IMPLEMENTED | TESTED unit/integration partial | Question bank | Количество вариантов ограничено доступностью контента |
| CORE-07 | Таймер | Вопрос/сессия/пауза/countdown/reload/hidden tab; время ответа фиксируется после проверки | P0 | IMPLEMENTED | TESTED unit + jsdom integration | Timestamp clock | Реальный browser QA ещё не выполнен |
| CORE-08 | Сессия | Уникальные вопросы, hint, skip, answer lock, pause, early finish, restore, no duplicate record | P0 | IN_PROGRESS | TESTED jsdom partial | Training engine | Browser close/recovery не E2E проверены |
| CORE-09 | Question types | Single/multi/boolean/numeric/text/fill/matching/order/code output/error with validation | P0 | IN_PROGRESS | Unit evaluator coverage for 10 schema types; integration on active flow; no 10-type browser sweep | Content schema | Engine supports all 10 type identifiers using accessible choice/input/select controls; only 5 types are represented in the current 17-item bank; matching tested at evaluator level, full history/import rendering for all types still needs QA |
| CORE-10 | Results | Score, skipped/timeouts distinct, first try, hints, avg and total response time, active duration, item review | P0 | IN_PROGRESS | TESTED integration partial | Session model | Тема/уровень aggregates ещё ограничены |
| CORE-11 | History | Open all past sessions, paginated/filterable by date and skill, inspect answers/time/explanations, replay, repeat only mistakes | P1 | IN_PROGRESS | TESTED integration for completion/open/replay/second immutable record | Session local storage | Unlimited stored records + show-more; period/skill filters and repeat-only-errors-from-old-history still need completion; no browser QA |
| CORE-12 | Mistakes | Filters, retry latest/selected/all, retention scheduling | P1 | IN_PROGRESS | TESTED filters utility | Attempts, FSRS | Source errors works; full error metadata and spaced review missing |
| CORE-13 | Bookmarks | Deduplicate, persist, filter, start from favorites | P1 | IN_PROGRESS | NOT_STARTED | local profile | Toggle/persist exists; catalog/filter UX incomplete |
| CORE-14 | Import/export | Validate old/new JSON, merge/replace without data loss | P0 | IN_PROGRESS | TESTED unit (27 total suite) | LocalData schema | Merge now preserves current preferences/profile keys; import UX still lacks browser round-trip, malformed current-history, quota and storage-failure QA |
| CORE-15 | Local DB | Versioned IndexedDB, safe migrations | P1 | NOT_STARTED | NOT_STARTED | Dexie/IndexedDB | Current storage is localStorage |
| CONTENT-01 | Market research | 50 RU + 50 international real unique vacancies, source/date matrix | P1 | IN_PROGRESS | NOT_STARTED | Research sources | Only 5 RU/0 validated INT records |
| CONTENT-02 | Knowledge bank | 50 current iteration questions (10 SQL,7 Python,6 pandas,7 stats,4 probability,6 A/B,6 product,4 ML) | P0 | IN_PROGRESS | TESTED schema, partial manual review | Expert audit | 17 only; no independent reviewer |
| CONTENT-03 | Full first release | 300 questions,100 cards,50 theory,30 SQL,20 Python,10 cases,5 interviews,2 projects | P1 | NOT_STARTED | NOT_STARTED | Content workflow | Not achieved |
| CONTENT-04 | Knowledge library | Notes, flashcards, shortcuts, sources and reviewed content | P1 | NOT_STARTED | NOT_STARTED | Verified content | Not implemented |
| CONTENT-05 | Independent audit | Independent second reviewer for published material | P1 | BLOCKED | NOT_STARTED | Reviewer availability | No independent/human reviewer in this environment |
| CODE-01 | SQL sandbox | Execute SQL locally, test results, dialect labels, limits | P1 | NOT_STARTED | NOT_STARTED | DuckDB/PGlite/WASM | Not available |
| CODE-02 | Python/pandas sandbox | Isolated lazy WebWorker, grading multiple test cases | P1 | NOT_STARTED | NOT_STARTED | Pyodide | Not available |
| LEARN-01 | FSRS | Due queue, recall ratings, history and scheduling tests | P1 | NOT_STARTED | NOT_STARTED | Flashcard bank | Not available |
| LEARN-02 | Plan | Interview date/time based personalized plan, no debt overload | P2 | NOT_STARTED | NOT_STARTED | Skill profile | Not available |
| LEARN-03 | Interview/cases | timed mock interviews, rubric and business cases | P2 | NOT_STARTED | NOT_STARTED | Content | Not available |
| LEARN-04 | Projects | Data packs, rubric, alternative solutions | P2 | NOT_STARTED | NOT_STARTED | Licensed datasets | Not available |
| GAME-01 | Gamification | XP separate from proficiency, verified achievements, goals | P2 | IN_PROGRESS | TESTED partial | Events | Limited achievements only; no XP/streak algorithm |
| ANALYTICS-01 | Progress | Session history, calendar, actual per-skill progress | P1 | IN_PROGRESS | TESTED partial | Persistent attempts | Some analytics/UI not built |
| APP-01 | i18n/themes | All release routes, components and metadata in RU/EN; light/dark | P1 | IN_PROGRESS | TESTED build only | Locale dictionary | New engine strings localized, no full i18n audit |
| APP-02 | Mobile/accessibility | Keyboard, focus, contrast, 360/390/768/1440 verification | P0 | IN_PROGRESS | NOT_STARTED browser | Browser automation | No browser binary/test run |
| APP-03 | PWA/offline | installable manifest, cached loaded content only | P2 | IN_PROGRESS | NOT_STARTED | Service worker | Manifest only; offline not supported |
| OPS-01 | CI/build | TypeScript, content validation, tests, build, Pages workflow | P0 | IMPLEMENTED | TESTED local | GitHub Actions | PR CI checks need remote run |
| OPS-02 | Production | no known blocker, runtime QA, published URL | P0 | NOT_STARTED | NOT_STARTED | QA/Pages | Pages not confirmed enabled |
