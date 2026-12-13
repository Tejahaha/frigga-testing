# Preparation checks

From the slugify root run `node ..\frigga-testing\verify-package.mjs` against the original package. The validator reads files only. It checks the frozen baseline, so append future results separately in capture-log.tsv.

- 35 distinct IDs across two eight-column matrices. Baseline Pass 09, 10, 24. Blocked 13, 14, 25. Other 19 Not run. S01–S10 Not run with blank actuals.
- 80 cited ranges checked for valid bounds. 18 selected expected strings found on their stated upstream assertion lines. These are static checks. The semantic review and qualifications appear in answer-key.md.
- 8 runner blocks in 5 threads, 20 numbered items spanning 18 unique cases. Recovery pairs count once each. The first block has 13 items. The first three sends cover 15 cases. S09 also needs UI evidence.
- 28 planned public calls recorded with unavailable actuals. No fixture import succeeded. No Code0 runner, helper, trigger or new UI observation was generated during preparation.

Do not sum evidence events as independent product observations. The original historical evidence comes from the supplied ledger and two existing pilot screenshots. No new screenshot or runner ID is implied.

The [subsequent isolated comparison](comparison/answers.md) succeeded. The historical blocked log remains unchanged apart from path redaction.

## Published capture review

From the fixture root, run `node ../frigga-testing/verify-results.mjs` to check the combined register against the original matrices, linked response excerpts and published totals. This checks data integrity. The [report](results/README.md) explains the human-readable grading and its limits.
