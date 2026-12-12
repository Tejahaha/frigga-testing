# Fixture verification · 13 December 2026 · Windows PowerShell

This is the original blocked attempt. See [the later successful run](comparison/answers.md).

Working directory `<fixture>`. Recorded and observed HEAD both equal `99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7`. All fixture reads used this checkout. No install, checkout change or upstream test run.

## G1 · Identity

```powershell
git rev-parse HEAD
git branch --show-current
git diff --exit-code HEAD --
```

Observed the SHA above, branch `main`, no tracked diff (exit 0).

## G2 · Baseline

```powershell
git --no-optional-locks status --short
git --no-optional-locks status --short --untracked-files=all --no-renames --ignore-submodules=all
```

First output was `?? works/`. The expanded listing follows.

```
?? works/evidence_judge.png
?? works/own_read-blue_testing.png
```

Git warned that it could not read the user-level ignore file at <user>/.config/git/ignore. Treat this as observed scope. Preserve both screenshots. Compare live output again in the morning.

## N1 · Symbol scope

```powershell
git grep -n -F 'slugifyAcronymPreserver' HEAD
git grep -n -F 'normalizeSlugEdges' HEAD
rg --hidden -n -F 'slugifyAcronymPreserver' -g '!.git' .
rg --hidden -n -F 'normalizeSlugEdges' -g '!.git' .
```

All four returned no matches (exit 1). This covers tracked HEAD and searchable working-tree text within the fixture. The actual helper and call are at index.js:32–39,146–148. Default export at index.js:76.

## N2 · Citation scope

```powershell
git grep -n -F 'red blue' HEAD -- test.js
(Get-Content test.js).Count
```

No match (exit 1), 746 lines. Reviewed the test calls including parameterized cases. No equivalent generated red/blue assertion found. The related underscore call is test.js:109. The counter wrapper at test.js:566–567 is distinct from the bare empty-input query.

## Runtime gate

```powershell
node -v
node --input-type=module -e "await import('./index.js')"
node --input-type=module -e "for(const p of ['escape-string-regexp','@sindresorhus/transliterate'])try{console.log(import.meta.resolve(p))}catch(e){console.log(p,e.code)}"
```

Node v22.20.0 meets package.json:15–17. Import stopped with ERR_MODULE_NOT_FOUND for escape-string-regexp at index.js:1. Both package probes returned ERR_MODULE_NOT_FOUND (index.js:1–2, package.json:45–48).

## Synthetic batch · fixture only

Exact staging commands before copying the files to the report folder.

```powershell
$d=Join-Path $env:TEMP "frigga-99b35c2-qa-report"; node --check "$d\fixture-check.mjs"; node "$d\fixture-check.mjs" | Set-Content -Encoding UTF8 "$d\fixture-results.jsonl"; Write-Output $LASTEXITCODE
```

Syntax check produced no error. Batch exited 2 at import. **28 planned calls, 28 blocked before invocation, 0 values observed, 0 assertion comparisons.** fixture-results.jsonl stores each input, options, owner, expected string and error in order. Null actual means unavailable and differs from the expected empty string in 11. Rows 09 and 10 are fixture comparisons only. 21 is a reference check, S08 concerns a private helper and S09 concerns workspace identity. These are outside the public-call script. No Code0 interaction occurred.

For a future dependency-ready checkout run `node ..\frigga-testing\fixture-check.mjs` from the fixture and preserve the new output separately. The script rejects changed HEAD or tracked changes. Never replace tonight’s log.
