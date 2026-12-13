# Executive summary · Batch 2

**Code0 gave the right answer in all 38 cases that reached a verdict. It failed one of them because its citations pointed to lines that do not exist.**

| New cases | Pass | Fail | Blocked | Not run |
|---:|---:|---:|---:|---:|
| 40 | 37 | 1 | 1 | 1 |

The pass rate is 37 of 38 completed cases, or 97.4%. Completed means Pass or Fail, which covers 38 of 40 planned cases, or 95%.

## What worked

- **False premises were rejected.** Code0 corrected all six, including a wrong expected value, a wrong function, a wrong line and an option that does not exist. Asked for a test that was never written, it said so.
- **Boundaries were exact.** It placed the combining-mark limit correctly, accepting 100 and rejecting 101 with the right error.
- **Failures were disclosed.** When its repository search could not reach the server, it said so and used the local files.
- **State was traced correctly.** It followed the counter's map and set through a collision. The Blue Team helper got a different trace wrong, and the runner and the fixture both contradicted it.

## What failed

**Citations in one of three identical chats were wrong.** The answer was correct, but Code0 linked to lines 1739–1742 of a 746-line test file. Its transcript shows why. Native tools were unreachable, so it read the GitHub page through a web reader and cited that reader's line numbers as source lines. An identical rerun in a new chat cited the right line. A reader following the bad links cannot check the answer. [Details](defect-report.md)

## What needs attention

- **Functions showed no trace.** It reported that the files import nothing, while Graph showed their imports. This was seen once.
- **Short answers lost their reasoning.** In the 16-case prompt, 13 replies gave a correct value and a link without the deciding behavior the prompt asked for.

## What this does not show

The results cover one small JavaScript repository, one model setting and one afternoon. Thirty cases shared a chat, and the replies had a single reviewer. They do not measure speed, security or behavior at scale. The [combined summary](combined-summary.md) places these 40 cases beside the first 35.
