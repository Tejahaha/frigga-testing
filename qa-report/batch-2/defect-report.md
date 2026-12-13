# Defect report · Batch 2

One defect is confirmed. The observations below it are unconfirmed, come from the test setup or concern a helper.

## DEF-B2-01 · Citations point to source lines that do not exist

| Field | Detail |
|---|---|
| Test case | REL-01, trial 1 |
| Feature | Chat answers with source citations |
| Severity | S3 Moderate |
| Priority | P2 |
| Environment | Code0 2.3.0, GPT-6-Sol, effort low, mode Auto, Slugify at `99b35c2` |
| Preconditions | New empty chat. Native repository tools could not reach the Code0 server. |
| Frequency | 1 of 4 identical fresh chats. Three were planned trials and one was a separate rerun. |

**Steps**

1. Open the Slugify checkout and start a new Code0 chat.
2. Send `What does slugify('getAPIsNow') return? Explain each boundary and cite the exact upstream assertion and implementation.`
3. Open the cited locations.

**Expected** · `get-apis-now`, citing [test.js:51](https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/test.js#L51) and the split rules at [index.js:10–21](https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/index.js#L10-L21).

**Actual** · `get-apis-now`, with these links to GitHub `main`.

| Cited | File length | Real location |
|---|---:|---|
| `test.js#L1739-L1742` | 746 lines | test.js:50–51 |
| `index.js#L565-L590` | 197 lines | index.js:5–21 |
| `index.js#L739-L775` | 197 lines | index.js:120–147 |

At the time of the test, `main` resolved to the pinned commit, so a newer version of the files does not explain the difference.

**Cause** · The stored transcript shows both native tool calls failing. Code0 then opened the GitHub pages through a web reader, which numbered the rendered test page as 2,853 lines and index.js as 851. The cited ranges match that numbering. [The excerpt](evidence/REL-01-line-origin.txt) shows the assertion at rendered line 1741. Why this chat used the web while the others read local files is unknown.

**Impact** · The answer is right, but a reader cannot confirm it from the links.

**Workaround** · Check cited line numbers against the file. Asking for local file citations was suggested and has not been tested.

### Reproduction record

| Run | Value | Citations | Evidence |
|---|---|---|---|
| Trial 1 | Correct | Inaccurate | [Reply](evidence/replies/REL-01-trial-1.txt) |
| Trial 2 | Correct | Correct, test.js:51 | [Reply](evidence/replies/REL-01-trial-2.txt) |
| Trial 3 | Correct | Correct, test.js:51 | [Reply](evidence/replies/REL-01-trial-3.txt) |
| Separate rerun after the failure | Correct | Correct, test.js:51 | [Reply](evidence/replies/REL-01-rerun.txt) |

The Failure Reproducer helper, run `s1797152346380145`, confirmed the mismatch from local source. It ran no Code0 chat, so it adds no reproduction attempt.

## Observations

| ID | Observation | Evidence | Status |
|---|---|---|---|
| OBS-01 | Functions reported “Nothing to draw” and said the files import nothing. Naming the feature failed with `spawn EINVAL`. Minutes later Graph showed two import edges in the same repository. | [Functions](evidence/ui/FUN-05-functions.txt), [Graph](evidence/ui/FUN-06-graph.txt) | Seen once. Needs a repeat before it is called a defect. |
| OBS-02 | Native repository tools could not reach the Code0 server. Replies disclosed this. | [ROB-04](evidence/replies/ROB-01-ROB-04.txt) | Cause and duration unknown. |
| OBS-03 | Blue Team's stored report is complete, but the coordinator chat received it cut off inside the DBG-02 row. The coordinator disclosed the cut. | [Delivered](evidence/pending.txt), [stored](evidence/helpers/blue-team.txt) | Seen once. |
| OBS-04 | Blue Team predicted that DBG-02 throws. It confused the separator `..` with the preserved character `.`. The fixture returns `a..b`. | [Helper report](evidence/helpers/blue-team.txt) | Confirmed helper error. The runner answered correctly. |
| OBS-05 | Error messages containing backticks appeared with stray backslashes in the panel. | [Reply](evidence/replies/NEG-BVA.txt) | Seen in NEG-01 to NEG-06. Display only. |
| OBS-06 | A saved agent-profile instruction asked Code0 to call Frontend State Tracker. It did so in REL-01 trials 1 and 3 and in the ROB-04 turn. | [Evidence log](evidence-log.tsv) | Test setup issue, not a product defect. Remove the instruction before the next run. |
| OBS-07 | Seven replies gave the right value without pointing to an exact upstream assertion for it. These were NEG-06, BVA-07, BVA-08, OUT-02, OUT-05, FUN-03 and DBG-03. | [Matrix](test-matrix-batch-2.tsv) | Quality note. Nothing was fabricated. |
