# Frigga assessment · Code0 QA · Draft

## Setup and method

Code0 was evaluated against the public sindresorhus/slugify checkout at 99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7 on main. The pinned implementation and upstream tests supplied the answer key. The checkout had untracked works/ screenshots and no tracked diff. Git warned about access to the global ignore file. The initial import failed on missing dependencies. An isolated copy under Node v22.20.0 later passed 28 synthetic comparisons and 84 upstream tests. These checks cover the fixture only.

The earlier report recorded Windows 10.0.26300.10248, VS Code 1.150.0 and GPT-6-Sol, low effort, Auto. The extension version was unknown. No live Code0 session was used in preparation.

## Latest chat capture

The [case-by-case report](results/README.md) reviews all 20 supplied prompt items against the independent key. The [combined register](results/all-cases.tsv) preserves the original observations and records the newer answers separately. The later model, extension version, exact settings, timestamps and session boundaries were not independently captured.

| Suite | Historical Pass | Supported replies | Partial | Blocked | Not run | Total |
|---|---:|---:|---:|---:|---:|---:|
| Original cases | 3 | 9 | 0 | 3 | 10 | 25 |
| Stretch cases | 0 | 8 | 1 | 0 | 1 | 10 |
| **Combined** | **3** | **17** | **1** | **3** | **11** | **35** |

All 25 strings in the 13-question shared batch matched the local reference outputs. The later replies supplied a correct follow-up citation, consistent Hello World result and successful symbol recovery. The workspace answer identified a real local variable where the key expected the imported defaults. The question was ambiguous and UI selection was unverified. Two replies reported unavailable services. No product defect was confirmed.

## Confirmed historical results

The supplied 25-case ledger has **3 Pass, 0 Fail, 3 Blocked and 19 Not run**. Ten stretch cases began as Not run. Combined starting inventory is 35 cases with 3 Pass, 0 Fail, 3 Blocked and 29 Not run.

- **09** returned `a.b.c` against a pre-run key. Blue s1797108355647463 and Judge s1797108515168526. The existing works/evidence_judge.png shows a review and another review starting on the same reply. This is one runner answer.
- **10** returned `foo$1bar`. Judge s1797108719836415 checked it after the run. The cited comment at index.js:143 supports intent. Line 144 performs insertion and 33–38 implement cleanup. Batch Judge s1797109252059129 questioned the absent pre-key. The historical qualified Pass remains post-run.
- **24** demonstrated native invocation. Red s1797109045198443 and Blue s179710920389298 returned IDs. The earlier Blue attempt s1797109096645334 lacked source access. The second used labeled excerpts. The existing works/own_read-blue_testing.png documents pilot dispatch only. Batch IDs and prior answers come from the supplied ledger.

## Limitations

**13 and 14** stopped at a Functions overview showing “1 FEATURE” and “4 files”. Export traces remain unverified. **25** showed automation history for another repository. No slugify automatic event was established. A signed-in workspace did not exercise sign-in or switching. No conclusion about Graph coverage follows from imports alone.

A fabricated test citation would fail citation accuracy independently of the returned value. Blocked source access describes a tool limitation. A confirmed product defect requires an observed discrepancy against a supported expectation, preserved conditions and sufficient reproduction evidence. No such defect or failure rate is claimed here.
