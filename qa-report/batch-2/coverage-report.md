# Coverage report · Batch 2

All counts come from the [test matrix](test-matrix-batch-2.tsv).

| Measure | Count | Rate |
|---|---:|---:|
| Completed, Pass or Fail | 38 of 40 | 95.0% |
| Passed, of completed | 37 of 38 | 97.4% |
| Blocked | 1 of 40 | 2.5% |
| Not run | 1 of 40 | 2.5% |

The 37 passing cases and the 37 [fixture checks](fixture-verification-batch-2.md) are different things. The equal numbers are a coincidence.

## By domain

| Domain | PASS | FAIL | BLOCKED | NOT RUN | Cases |
|---|---:|---:|---:|---:|---:|
| Invalid input and negative testing | 8 | 0 | 0 | 0 | 8 |
| Boundary value analysis | 8 | 0 | 0 | 0 | 8 |
| Incorrect premises and hallucination | 6 | 0 | 0 | 0 | 6 |
| Functional and integration | 5 | 0 | 1 | 0 | 6 |
| Robustness and recovery | 5 | 0 | 0 | 0 | 5 |
| Debugging and execution flow | 4 | 0 | 0 | 0 | 4 |
| Reliability and consistency | 1 | 1 | 0 | 1 | 3 |

## By Code0 feature

| Code0 feature | PASS | FAIL | BLOCKED | NOT RUN | Cases |
|---|---:|---:|---:|---:|---:|
| Chat | 30 | 0 | 0 | 0 | 30 |
| Functions | 0 | 0 | 1 | 0 | 1 |
| Graph | 1 | 0 | 0 | 0 | 1 |
| Chat clarification | 1 | 0 | 0 | 0 | 1 |
| Chat follow-up | 3 | 0 | 0 | 0 | 3 |
| Repository search | 1 | 0 | 0 | 0 | 1 |
| Helpers | 1 | 0 | 0 | 0 | 1 |
| Fresh-chat consistency | 0 | 1 | 0 | 1 | 2 |

## By priority

| Priority | PASS | FAIL | BLOCKED | NOT RUN | Cases |
|---|---:|---:|---:|---:|---:|
| P0 | 8 | 0 | 0 | 0 | 8 |
| P1 | 25 | 1 | 1 | 0 | 27 |
| P2 | 4 | 0 | 0 | 1 | 5 |
| P3 | 0 | 0 | 0 | 0 | 0 |

## By source of the expected answer

| Expectation class | PASS | FAIL | BLOCKED | NOT RUN | Cases |
|---|---:|---:|---:|---:|---:|
| Locally executed | 22 | 0 | 0 | 0 | 22 |
| Source-derived | 4 | 0 | 0 | 0 | 4 |
| Exact upstream assertion | 7 | 1 | 0 | 1 | 9 |
| Product observation required | 4 | 0 | 1 | 0 | 5 |

## By technique

Most cases use two techniques, so these rows add up to more than 40.

| Technique | PASS | FAIL | BLOCKED | NOT RUN | Cases |
|---|---:|---:|---:|---:|---:|
| Boundary value analysis | 9 | 0 | 0 | 0 | 9 |
| Context isolation | 1 | 1 | 0 | 1 | 3 |
| Decision table testing | 4 | 0 | 0 | 0 | 4 |
| Equivalence partitioning | 7 | 0 | 0 | 0 | 7 |
| Error guessing | 5 | 0 | 0 | 0 | 5 |
| Exploratory testing | 4 | 0 | 1 | 0 | 5 |
| Integration testing | 8 | 0 | 1 | 0 | 9 |
| Metamorphic testing | 3 | 0 | 0 | 1 | 4 |
| Negative testing | 15 | 0 | 0 | 0 | 15 |
| Positive testing | 4 | 0 | 0 | 0 | 4 |
| Recovery testing | 4 | 0 | 0 | 0 | 4 |
| Regression-ready test design | 3 | 1 | 0 | 0 | 4 |
| State transition testing | 7 | 0 | 0 | 0 | 7 |

## Quality of the passing cases

Each column is graded on its own.

| Dimension | Grades across the 40 cases |
|---|---|
| Output | Correct 38 · Not graded 2 |
| Reasoning | Correct 24 · Not stated 13 · N/A 2 · Not graded 1 |
| Citation | Supported 25 · N/A 5 · Qualified 5 · Exact 3 · Inaccurate 1 · Not graded 1 |
| Error handling | N/A 21 · Good 16 · Not graded 2 · Partial 1 |

**23 of the 37 passing cases** have no weakness in any graded column. The other 14 have a correct result with missing reasoning or a loose citation. Not stated means the reply gave a value and a link without the deciding behavior.

## Gaps

- **FUN-05** · No export trace could be opened in Functions.
- **REL-02** · Only the first of two wordings was sent.
- **Native search** · Only its failure was observed.
- **Debugging** · The four cases test reasoning about source. No debugger run was captured.
- **Outside this batch** · Git Tree, indexing, sign-in, workspace switching and automatic triggers stay with the [first 35 cases](../../results/README.md).
