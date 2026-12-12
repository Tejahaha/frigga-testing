# Frigga Testing

This repository tracks a QA assessment of **Code0**. We ask Code0 to explain a small JavaScript library, check its citations against pinned source, and compare its workspace tools with the files and Git state visible on disk. The public [Slugify fixture](https://github.com/sindresorhus/slugify/tree/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7) supplies a reproducible answer key.

**Running Code0?** Start with [the capture guide](START-HERE.md) and [runner prompts](runner-chat.md). Open only Slugify in Code0. Keep this repository outside its workspace and save complete replies before opening the key.

## Results so far

| Code0 cases | Pass | Fail | Blocked | Not run | Total |
|---|---:|---:|---:|---:|---:|
| [Original assessment](test-matrix.tsv) | 3 | 0 | 3 | 19 | 25 |
| [Stretch suite](stretch.tsv) | 0 | 0 | 0 | 10 | 10 |
| Total | 3 | 0 | 3 | 29 | 35 |

Two historical answers passed. Case 09 had a key before execution. Case 10 was checked after the answer and has a qualified citation. Case 24 demonstrated native manual helper invocation. The [pilot dispatch](works/own_read-blue_testing.png) and [judge review](works/evidence_judge.png) show part of that workflow. A second review of one reply counts as one runner execution.

The Functions overview did not provide export traces for 13 and 14. Case 25 lacked a matching automatic trigger run. No product defect has been confirmed. The new runner batch is awaiting capture.

## What the tests measure

| Coverage | IDs | Evidence to collect |
|---|---|---|
| Sign-in, indexing and workspace identity | 01–04, S09 | Before and after views, active workspace and package metadata |
| Values and source citations | 05–12, S01–S07 | Exact output, deciding transformation and relevant source lines |
| Functions and Graph | 13–16, S09 | Selected node, exposed trace or link, and actual destination |
| Git Tree | 17–20, S10 | Fresh Git output beside each view, with an optional human edit and restoration |
| Follow-up, consistency and recovery | 21–23, S08 | Ordered turns, fresh thread boundaries and search scope |
| Manual helper and automatic trigger | 24–25 | Native dispatch IDs and a distinct event-linked automation record |

S09 spans two screens and counts once. The [UI checklist](ui-checklist.md) describes the clicks and captures. Sign-out, edits and pushes are unnecessary for the core run.

## Run and grade

1. Capture the SHA, model, extension version, settings and initial workspace. Preserve unknown fields as blanks.
2. Send the first 13 questions together in A. Ask 21 immediately after the reply. Open B for 22. Continue C–E with the session breaks in the prompts. Eight sends cover 18 distinct case IDs.
3. Record raw evidence outside the indexed workspace. Use [capture-log.tsv](capture-log.tsv) for future trials. The matrices preserve the original baseline. Raw files in `captures/` are ignored by Git by default.
4. In a separate main chat use [the coordinator prompt](coordinator-prompt.md). Substitute the two absolute folder paths first. Freeze the key before revealing captured replies. Grade output, reasoning and citation accuracy separately using the [comparison sheet](comparison/side-by-side.tsv).
5. Record a missing prerequisite as Blocked and an unattempted case as Not run. An invented exact test fails citation accuracy even when the value is correct. For verified mismatches only, preserve up to three exact reruns and keep any one-variable diagnostic separate. Update the [submission draft](submission-draft.md) from observed evidence.

## Expected results and fixture evidence

<details>
<summary>Open after runner capture — selected expected values</summary>

| Case | Expected result | Why it matters |
|---|---|---|
| 09 | `a.b.c` | Literal dot insertion and escaped cleanup |
| 10 | `foo$1bar` | A callback inserts the separator literally |
| S02 | `café` and `done` | With transliteration disabled the combining key matches only the decomposed input |
| S03 | `a__b` in all three calls | Filtering and cleanup can lead to the same value through different steps |
| S04 | `öpnv-24-ticket` and `öpnv24ticket` | Only decamelization changes |
| S06 | A → `foo`, `foo-2`, `foo-2-2` · B → `foo`, `foo-2` · A → `foo-3` | Collisions are resolved within each counter |
| S07 | `red_blue` | The upstream underscore example uses different words |

The [full answer key](answer-key.md) classifies every expectation and cites the pinned lines. [Numbered source excerpts](source-excerpts.md) support reviewers without direct access. [Comparison answers](comparison/answers.md) include explanations for every prompt. The comparison author had access to the key.

</details>

The [initial in-place attempt](fixture-verification.md) stopped at missing dependencies. Its [blocked log](fixture-results.jsonl) is preserved. A later byte-matched temporary copy completed **[28/28 synthetic calls](comparison/results.jsonl)** and **[84/84 upstream tests](comparison/upstream.tap)**. A [separate trace](comparison/trace.jsonl) records intermediate separator values. These measurements validate Slugify expectations and contribute zero Code0 passes.

## Reproduce the checks

Use Git, Node.js 22 or later and npm. Keep sibling folders named `slugify` and `frigga-testing`. The recorded runtime used Node 22.20.0, transliterate 3.1.0 and escape-string-regexp 5.0.0. See [dependency integrity data](comparison/runtime-packages.json).

From the Slugify root at `99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7`, run the read-only package checks below.

```sh
git rev-parse HEAD
node ../frigga-testing/verify-package.mjs
node ../frigga-testing/verify-comparison.mjs
```

Follow the [isolated reproduction procedure](comparison/answers.md#reproduction-and-scope) to execute the fixture again. The script verifies the SHA and compares the copied source bytes before importing. Preserve fresh results separately. The initial validator deliberately checks the historical blocked log. The comparison validator checks the later successful run.

Slugify source excerpts are reproduced under the [upstream MIT license](SLUGIFY-LICENSE). Historical local paths have been generalized in this repository copy.