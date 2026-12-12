# Frigga assessment · Code0 QA · Draft

## Setup and method

Code0 was evaluated against the public sindresorhus/slugify checkout at 99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7 on main. The pinned implementation and upstream tests supplied the answer key. The checkout had untracked works/ screenshots and no tracked diff. Git warned about access to the global ignore file. The initial import failed on missing dependencies. An isolated copy under Node v22.20.0 later passed 28 synthetic comparisons and 84 upstream tests. These checks cover the fixture only.

The earlier report recorded Windows 10.0.26300.10248, VS Code 1.150.0 and GPT-6-Sol, low effort, Auto. The extension version was unknown. No live Code0 session was used in preparation.

| Morning metadata | Capture |
|---|---|
| Date, time zone and SHA | |
| OS and VS Code | |
| Code0 extension version | |
| Active model, effort and mode | |
| Index state and workspace | |
| Evidence paths and thread IDs | |

## Confirmed historical results

The supplied 25-case ledger has **3 Pass, 0 Fail, 3 Blocked and 19 Not run**. Ten additional stretch cases remain Not run. Combined starting inventory is 35 cases with 3 Pass, 0 Fail, 3 Blocked and 29 Not run. No new runner answers or verified defects were added tonight.

- **09** returned `a.b.c` against a pre-run key. Blue s1797108355647463 and Judge s1797108515168526. The existing works/evidence_judge.png shows a review and another review starting on the same reply. This is one runner answer.
- **10** returned `foo$1bar`. Judge s1797108719836415 checked it after the run. The cited comment at index.js:143 supports intent. Line 144 performs insertion and 33–38 implement cleanup. Batch Judge s1797109252059129 questioned the absent pre-key. The historical qualified Pass remains post-run.
- **24** demonstrated native invocation. Red s1797109045198443 and Blue s179710920389298 returned IDs. The earlier Blue attempt s1797109096645334 lacked source access. The second used labeled excerpts. The existing works/own_read-blue_testing.png documents pilot dispatch only. Batch IDs and prior answers come from the supplied ledger.

## Limitations

**13 and 14** stopped at a Functions overview showing “1 FEATURE” and “4 files”. Export traces remain unverified. **25** showed automation history for another repository. No slugify automatic event was established. A signed-in workspace did not exercise sign-in or switching. No conclusion about Graph coverage follows from imports alone.

A fabricated test citation would fail citation accuracy independently of the returned value. Blocked source access describes a tool limitation. A confirmed product defect requires an observed discrepancy against a supported expectation, preserved conditions and sufficient reproduction evidence. No such defect or failure rate is claimed here.

## Morning addendum · Complete after capture

- New evidence and helper IDs — [paths, time, exact runner settings, native IDs or access errors]
- Shared-context A and immediate follow-up — [IDs, exact reply excerpts, separate output, reasoning and citation grades]
- Fresh B and sessions C–E — [consistency, recovery, workspace evidence]
- Screens and automation — [scope, screenshots, observed limitations]
- Verified mismatch only — [expected source, actual, impact, exact reruns, separate control, unresolved confounds]
- Revised unique-ID totals — [baseline 25, stretch 10, combined 35, each split by status, pending reviews identified]

Retain historical results alongside new observations. Exclude empty placeholders and private information from any final submission.
