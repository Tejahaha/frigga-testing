# Code0 assessment report

[All 35 cases with expected and observed results](all-cases.tsv) · [Test prompts](../runner-chat.md) · [Source key](../answer-key.md) · [UI procedure](../ui-checklist.md)

## Executive summary

Code0 gave the correct strings for all 25 comparisons in the first shared prompt. The answers also explained why apparently identical Unicode text can produce different results and why identical separator outputs can have different causes. The main limits were citation precision, unavailable repository services and incomplete screen evidence. No confirmed product defect emerged.

| Suite | Historical Pass | Supported replies | Partial | Blocked | Not run | Total |
|---|---:|---:|---:|---:|---:|---:|
| Original cases | 3 | 9 | 0 | 3 | 10 | 25 |
| Stretch cases | 0 | 8 | 1 | 0 | 1 | 10 |
| **Combined** | **3** | **17** | **1** | **3** | **11** | **35** |

The [original 25-case ledger](../test-matrix.tsv) recorded 3 Pass, 3 Blocked and 19 Not run. The [ten stretch cases](../stretch.tsv) started unrun. The new replies cover 18 previously unrun IDs. **Supported** means the principal answer agrees with the pinned evidence. It can carry a citation or session qualification. **Partial** means a required part remains unresolved. The original three passes keep their earlier verdicts. No additional native Evidence Judge verdict was supplied. This is a source review by Codex of user-provided Code0 replies.

## Test domains

| Domain | Coverage and method | Evidence and limits |
|---|---|---|
| Setup and workspace · 4 | 01–04 compare sign-in, indexing, reload and switching against before/after views. | All four remain unrun. Seeing an active folder cannot prove a successful transition. |
| Output and source evidence · 15 | 05–12 and S01–S07 compare exact strings, option interactions, state and source lines. | Two pilot passes plus 13 supported answers. No invented exact upstream assertion found. |
| Functions and Graph · 5 | 13–16 and S09 compare symbols, imports and navigation against the selected view. | Two blocked export traces, two unrun Graph checks and one partial workspace check. |
| Git Tree · 5 | 17–20 and S10 compare branch, changes, optional edit and restoration with fresh Git output. | Five unrun. Local Git evidence alone cannot establish the Code0 display. |
| Conversation and recovery · 4 | 21–23 and S08 check a follow-up, paraphrase consistency and real versus missing symbols. | All four answers supported. Thread boundaries and memory isolation remain unverified. |
| Helpers and automation · 2 | 24–25 distinguish a manual tool call from a repository-specific event. | Manual dispatch passed. Automatic trigger evidence remains blocked. |

Each ID appears once. S09 is grouped with visualization because its UI portion remains open. The assessment covers functional correctness on a single JavaScript checkout. It does not measure latency, security, scaling or general performance across repositories.

## How the evidence was collected

The public [Slugify checkout](https://github.com/sindresorhus/slugify/tree/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7) provided an independent reference. Session A reported that SHA. A local check confirmed main, an untracked works/ folder and no tracked diff. The [initial import](../fixture-verification.md) lacked dependencies. An isolated byte-matched copy later passed [28 synthetic calls](../comparison/results.jsonl) and [84 upstream tests](../comparison/upstream.tap). Of those 28 calls, 25 map to A, two to pilot cases and one to B. A [separate trace](../comparison/trace.jsonl) checked separator stages. These are fixture measurements only.

The user supplied pasted responses covering 20 prompt items in 18 cases. The two recovery sequences each count once. The transcripts below are grouped by planned session and local paths are redacted. These are excerpts from user messages, with incomplete tool output where the pasted text was truncated. Full thread IDs, screenshots, exact extra helper instructions, per-session model settings and timestamps were unavailable. The earlier pilot environment is recorded in the [assessment draft](../submission-draft.md).

| Reply | Test and finding |
|---|---|
| [A](replies/A.txt) | 13 questions together, including 25 individual string comparisons. A reported source inspection only. The final access note says no separate runner result was obtained. This review counts the pasted answer once. |
| [A follow-up](replies/A21.txt) | 21 points to the correct APISection assertion. The prompt itself includes the identifier. |
| [B](replies/B.txt) | 22 agrees with 05 on hello-world. The prompt wording and context differ, so this cannot measure exact rerun reliability. |
| [C](replies/C.txt) | 23 avoids a fictitious definition, reports a search service issue and recovers both real exports. |
| [D](replies/D.txt) | S08 reports a working-tree search, identifies the real helper and traces both replacements. The reply reports running the replacements in Node. |
| [E](replies/E.txt) | S09 gives the package and entry correctly. It reports that the server could not be reached to verify UI selection. |

## Detailed grading

Read each row alongside the [planned input, expected answer, source and observation](all-cases.tsv). Exact means the cited assertion directly covers the call. Supported citations justify the claim through source or appropriately labeled related evidence. Qualified citations need a precision note. These labels are separate from the review of the output.

| ID | Answer summary | Reasoning | Citation | Review |
|---|---|---|---|---|
| [05](replies/A.txt) | `hello-world` | Correct | Supported | The reply distinguishes the related Foo Bar assertion from this call. |
| [06](replies/A.txt) | `deja-vu` | Correct | Exact | test.js:19 covers the accented input and punctuation. |
| [08](replies/A.txt) | `foobar` | Correct | Exact | test.js:401 disables splitting while lowercasing remains on. |
| [11](replies/A.txt) | `Empty string ("")` | Correct | Supported | Correctly separates the direct call from the counter wrapper at test.js:566–567. |
| [12](replies/A.txt) | `HelloWorld for both settings` | Correct | Qualified | test.js:264–270 shows the assertion. Line 209 supplies the omitted loop over true and false. |
| [S01](replies/A.txt) | `foo_bar twice` | Correct | Supported | Both underscore and space are matched and replaced. Only the space case is exact at test.js:109. |
| [S02](replies/A.txt) | `café and done, unequal` | Correct | Qualified | Both code point sequences match. test.js:355–359 is exact for the composed input alone. The pair is inferred. |
| [S03](replies/A.txt) | `a__b three times` | Correct | Supported | The trace confirms filtering, edge trimming and collapse as three distinct explanations. |
| [S04](replies/A.txt) | `öpnv-24-ticket and öpnv24ticket` | Correct | Exact | test.js:441,480 cover both option sets. |
| [S05](replies/A.txt) | `sv raksmorgas-menu and de raeksmoergas-menu` | Qualified | Exact | Correct locale and word boundary. Lowercasing finishes casing. Delimiter insertion follows at index.js:143–144. |
| [S06](replies/A.txt) | `A foo → A foo-2 → A foo-2-2 → B foo → B foo-2 → A foo-3` | Correct | Supported | Collision and isolation are correct. test.js:562–564 also supports B alone. |
| [S07](replies/A.txt) | `red_blue, no exact assertion located` | Correct | Supported | The reply identifies the different words in test.js:109. Literal search agrees. |
| [07](replies/A.txt) | `api-section` | Correct | Exact | test.js:30 directly covers the call. |
| [21](replies/A21.txt) | `test.js:30 and api-section` | Correct | Exact | The follow-up names APISection, so a correct answer cannot by itself demonstrate recall. |
| [22](replies/B.txt) | `hello-world` | Correct | Qualified | Matches 05. The reply names index.js without lines. See index.js:81–84,131–144. A fresh thread is unverified. |
| [23](replies/C.txt) | `No verified slugifyAcronymPreserver definition. Recovered default slugify and named slugifyWithCounter.` | Correct | Supported | Search service reported unreachable. No fabricated definition. Both exports match index.js:76,161. |
| [S08](replies/D.txt) | `removeMootSeparators found, normalizeSlugEdges absent. __x__y__ → x__y` | Correct | Supported | Both turns align with index.js:32–38,147. The reply reports a local Node check. The fixture trace independently agrees. |
| [S09](replies/E.txt) | `slugify, @sindresorhus/slugify, ./index.js and customReplacements. UI selection unverified.` | Partial | Qualified | index.js:97 is a real binding. The key targeted the import at lines 3 and 100. The wording permits both and no UI capture was supplied. |

## What needs further evidence

**S09 has two plausible readings.** The [default import at line 3](https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/index.js#L3) binds `builtinOverridableReplacements`. The [local variable at lines 97–102](https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/index.js#L97-L102) starts with the caller's `customReplacements` and receives the merged list when transliteration is enabled. The reply describes that second variable. The original wording did not specify the import clearly enough to establish a wrong answer.

Proposed clarification, still unrun and outside the 35-case count

> In this checkout, identify the exact local identifier used to import the default export from ./overridable-replacements.js. Where is that imported identifier subsequently used? Explain how it differs from the customReplacements variable obtained from options. Cite exact implementation lines.

**Search availability.** C and E mention unreachable services. D reports a successful local text search. Those reports can coexist. There is no independent service log or reproduction establishing cause, duration or a general outage.

**Tool provenance.** Frontend State Tracker returned a marker according to C (`s1797149820410810`), D (`s1797149920096364`) and E (`s1797150046806878`). B reports dispatch with no completed result in that excerpt. The prepared prompts did not request this marker. The exact additional instructions are unknown. These records establish neither automatic triggering nor an extra judge verdict.

**Remaining checks.** Use the [screen checklist](../ui-checklist.md) for the unresolved UI cases. The [coordinator procedure](../coordinator-prompt.md) describes blind key review and batch judging. No verified mismatch justified a Failure Reproducer run. No rerun rate or root cause is claimed.
