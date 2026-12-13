# Batch 2 · Code0 assessment

**40 new cases · 37 Pass · 1 Fail · 1 Blocked · 1 Not run**

Batch 2 asks whether Code0 stays accurate when the input is invalid, the premise is wrong, the tools fail or the question is repeated. [Slugify at `99b35c2`](https://github.com/sindresorhus/slugify/tree/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7) supplies the reference answers. Code0 is the product under test.

Start with the [executive summary](executive-summary.md). The one failure is explained in the [defect report](defect-report.md).

## Contents

| File | What it holds |
|---|---|
| [executive-summary.md](executive-summary.md) | Result, main findings and limits on one page |
| [test-matrix-batch-2.tsv](test-matrix-batch-2.tsv) | All 40 cases with prompts, expectations, replies and grades |
| [answer-key-batch-2.md](answer-key-batch-2.md) | Expected answers and source lines, frozen before the runner chats |
| [runner-prompts-batch-2.md](runner-prompts-batch-2.md) | Prompts to paste, grouped by chat |
| [fixture-verification-batch-2.md](fixture-verification-batch-2.md) | 37 checks run against Slugify itself |
| [ui-checklist-batch-2.md](ui-checklist-batch-2.md) | Screen checks that still need a person |
| [defect-report.md](defect-report.md) | One confirmed defect and seven observations |
| [coverage-report.md](coverage-report.md) | Counts by domain, technique, feature and priority |
| [evidence-log.tsv](evidence-log.tsv) | Every reply, helper run and screen capture with its ID and time |
| [combined-summary.md](combined-summary.md) | The 25, 10 and 40 cases reconciled to 75 |
| [evidence/](evidence) | Replies, helper reports, screen text and fixture records |

## Method

1. The expected answers were written from the source and the fixture run, then frozen at 14:19 IST on 13 December 2026. The first runner prompt went out at 14:21.
2. The prompts were sent in the live Code0 panel. Most replies were read from the panel as they appeared.
3. Each reply was later copied from Code0's stored chat transcript and matched to the panel capture.
4. Output, reasoning, citation and error handling were graded separately against the key and the cited lines.

A case passes when the result under test is correct and no supporting evidence is false. A thin explanation or a loose citation lowers its own column and leaves the status alone. [Coverage](coverage-report.md#quality-of-the-passing-cases) shows how many cases pass on every column.

| Citation grade | Meaning |
|---|---|
| Exact | Cites an upstream assertion for the same call |
| Supported | The cited line contains or directly introduces the deciding code |
| Qualified | The file is right, but the deciding line or the line number is missing |
| Inaccurate | The cited location does not exist or does not support the claim |

## Environment

| Item | Value |
|---|---|
| Product | Code0 2.3.0 in Visual Studio Code on Windows 11 |
| Model settings | GPT-6-Sol, effort low, mode Auto |
| Fixture | Slugify 4.0.1 at `99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7` |
| Fixture runtime | Node 22.20.0 in a separate copy with byte-matched source |

## Limits

- **One grader.** Codex drove the live session. Claude assembled and graded the results afterwards from the saved evidence. The Evidence Judge helper never reviewed these replies.
- **Shared context.** Thirty cases came from two prompts in one chat. They are separate questions, not independent trials.
- **Two replies were not seen live.** REL-03 turn 3 and the first REL-02 wording come from stored transcripts only.
- **No screenshots were saved.** Screen evidence is text read through Windows accessibility.
- **Saved profile text.** A leftover smoke-test instruction in the Code0 agent profile started an unrelated helper in some chats. See [OBS-06](defect-report.md#observations).
- **Native repository tools were unreachable** in the chats that tried them. Most answers rest on local file reads.

## Check the package

From the Slugify root, with `frigga-testing` as a sibling folder

```sh
node ../frigga-testing/verify-batch-2.mjs
```
