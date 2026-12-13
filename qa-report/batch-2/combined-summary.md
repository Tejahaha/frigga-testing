# Combined summary · 75 cases

| Suite | Pass | Supported | Partial | Fail | Blocked | Not run | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Original cases, 01–25 | 3 | 9 | 0 | 0 | 3 | 10 | 25 |
| Stretch cases, S01–S10 | 0 | 8 | 1 | 0 | 0 | 1 | 10 |
| Batch 2, NEG-01 to REL-03 | 37 | 0 | 0 | 1 | 1 | 1 | 40 |
| **All suites** | **40** | **17** | **1** | **1** | **4** | **12** | **75** |

**Supported** is a Batch 1 label for a pasted reply that agreed with the source. It is kept separate because those chats had less session evidence. For that reason no single pass rate is given for all 75 cases.

The first two rows are unchanged from the [Batch 1 report](../../results/README.md). Its matrices, replies and answer key were not edited.

## How the batches connect

| Batch 1 question | Batch 2 evidence |
|---|---|
| S09 left open which replacement variable was meant | FUN-04 asked directly and Code0 separated the import from the local variable |
| 13 and 14 could not open a Functions trace | FUN-05 was also blocked, with a more specific message |
| 15 had never been run in Graph | FUN-06 showed the import for a related check. Case 15 keeps its own status. |
| 05 and 22 compared different contexts | REL-01 repeated one exact prompt in three fresh chats |

## Remaining work

| Suite | Blocked | Not run |
|---|---|---|
| Original | 13, 14, 25 | 01, 02, 03, 04, 15, 16, 17, 18, 19, 20 |
| Stretch | None | S10, plus the screen half of S09 |
| Batch 2 | FUN-05 | REL-02 |
