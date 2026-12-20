# Content review record — 2026-12-20

Scope: 35 questions and theory items are source-linked and manually checked by this author-agent against cited official material where accessible, plus hand-recalculated deterministic examples. This is **not an independent expert review**. A schema validator is not semantic verification. No SQL/pandas execution sandbox is configured; those examples were checked by manual row/key tracing. Python snippets need the separate command-line execution check noted below.

| IDs / area | Evidence and method | Limits |
|---|---|---|
| Existing questions (`*-001`) | Review log `docs/content/review-log.md`; source list and calculation checks preserved there | Previously checked material is not independently audited |
| `sql-count-null-001` | PostgreSQL aggregate documentation states count(expression) counts non-null input values; values 10, NULL, 20 manually counted as 2 | No PostgreSQL server execution |
| `sql-join-multiplicity-001` | PostgreSQL table-expression semantics; one left row matches two right rows -> 2 pairs | Manual cardinality trace |
| `sql-union-all-semantics-001` | PostgreSQL set-operation docs; ALL preserves duplicates | Direct query not executed |
| `sql-matching-query-order-001` | PostgreSQL SELECT processing/WHERE-HAVING docs; manually matched stages | Manual trace |
| `sql-short-text-cte-001` | PostgreSQL SELECT/WITH docs; terminology check | No server execution |
| `python-mutable-default-code-error-001` | Python FAQ section “Why are default values shared between objects?”; solution checked against official example | Code not executed in this turn |
| `python-list-comprehension-output-001` | Python tutorial list-comprehension semantics; manually traced values | Command-line execution still to be recorded |
| `python-fill-blank-immutable-001` | Python built-in types docs; caveat about nested mutables | No runtime needed |
| `pandas-loc-iloc-001` | pandas indexing guide: loc label vs iloc position | Documentation version is current; no pandas sandbox |
| `pandas-transform-shape-001` | pandas GroupBy docs explicitly distinguish aggregation from like-indexed transformation | Manual shape check |
| `pandas-merge-duplicate-keys-001` | pandas merge guide; many-to-many matching cardinality manually calculated 2×3 | No pandas runtime |
| `numpy-broadcasting-output-001` | NumPy broadcasting guide: trailing dimensions match, result shape (2,3) | Shape manually checked |
| `statistics-standard-error-numeric-001` | NIST formula t=(mean−μ)/(s/√N); s=12,N=36 -> 2 | Arithmetic manually checked |
| `statistics-pvalue-conditional-001` | NIST p-value definition; conditional interpretation | No statistic computed |
| `probability-bayes-test-numeric-001` | Bayes rule from conditional probability and total probability; 90/(90+990)=8.33%, rounded to 8 | Source fetch returned error; OpenStax search result confirmed multiplication/conditional rule, not a second reviewer |
| `ab-test-randomization-unit-001` | Microsoft Research experimentation article; design rationale manually checked | Context-dependent recommendation; not universal rule |
| `product-arpu-numeric-001` | Amplitude revenue LTV docs describe cohort ARPU/ARPPU; numbers recalculated | Product metric must retain its stated population/window |
| `ml-precision-recall-001` | scikit-learn model evaluation documentation; 15/20=75% | Arithmetic manually checked |

Question files have `reviewStatus=verified` only for this source/logic check; it does not imply second-person review. Where a source fetch failed, that limitation is called out above; resolve before claiming external independent validation.
