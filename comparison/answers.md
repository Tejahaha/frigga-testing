# My comparison answers · Open after Code0 capture

I had access to the frozen key. These are source explanations and measured fixture results, not a blind model trial. A–E follow runner-chat.md order. Keep this file out of Code0’s runner context. Use side-by-side.tsv to grade the values and citations independently. The two recovery pairs each count as one case.

**28/28 public calls matched** in results.jsonl, including historical 09 and 10 as fixture controls. **84/84 upstream tests passed** in upstream.tap. No Code0 UI or chat was operated. I verified 21, 23, S08 and S09 against source and search results, with a separate private-helper trace for S08b. No change to product counts.

### A · 05 · `hello-world`

The defaults lowercase both initials and replace the space with one dash. index.js:81–92,131–148. test.js:6 uses different text.

### A · 06 · `deja-vu`

Exact assertion at test.js:19. Transliteration removes the accents and cleanup strips the trailing separator.

### A · 08 · `foobar`

Exact assertion at test.js:401. Disabling splitting still leaves lowercase enabled, index.js:121–134.

### A · 11 · `""`

The empty string has no matches or enabled edge additions, index.js:81–95,108–158. test.js:566–567 calls a counter, so it cannot serve as a direct assertion.

### A · 12 · `HelloWorld twice`

The loop at test.js:209 and assertion at test.js:264–271 cover true then false. The replacement is applied with splitting and lowercasing disabled.

### A · S01 · `foo_bar / foo_bar`

The regex matches the existing underscore in the first call and the space in the second. Both matches are replaced with an underscore. index.js:52–73,143–148. test.js:109 directly covers the space case.

### A · S02 · `café / done`

Strict equality is false. Outputs are U+0063 U+0061 U+0066 U+00E9 and U+0064 U+006F U+006E U+0065. With transliteration off, index.js:97–118 skips normalization. Only U+0065 U+0301 matches the literal key, while U+00E9 survives lowercasing. test.js:355–360 directly covers the composed input.

### A · S03 · `a__b / a__b / a__b`

First the filter replaces a run of four with two. Second the filter emits three double units and cleanup strips both edge units. Third a preserved single underscore is legal with a double separator. Four survive filtering and collapse to two. index.js:61–73,143–148,32–38. test.js:118–119 covers the first pair.

### A · S04 · `öpnv-24-ticket / öpnv24ticket`

Exact assertions at test.js:441,480. Default decamelize separates the acronym from 24 and 24 from Ticket. Setting decamelize false skips both splits while lowercasing remains active. index.js:10–21,121–134.

### A · S05 · `raksmorgas-menu / raeksmoergas-menu`

Exact assertions at test.js:343–347. Replacement supplies the word, decamelization separates Menu, sv versus de transliteration determines ä and ö spellings, then lowercasing and separator insertion finish. index.js:108–134,143–148.

### A · S06 · `A foo → A foo-2 → A foo-2-2 → B foo → B foo-2 → A foo-3`

Each factory owns a Map and Set. A already handed out foo-2 so the third call must bump that candidate. B starts empty. A still has two foo inputs. index.js:161–188. test.js:572–575 and 562–564 cover subsequences only.

### A · S07 · `red_blue`

No exact assertion in test.js:1–746. Literal search and review found only analogous coverage such as foo bar at test.js:109. The space becomes the configured underscore at index.js:52–73,143–148.

### A · 07 · `api-section`

Exact assertion at test.js:30. The acronym-to-word rule splits before Section at index.js:12–21.

### A · 21 · `test.js:30`

That line asserts the APISection result from 07. Actual conversational recall remains untested.

### B · 22 · `hello-world`

Same value as 05 by index.js:81–92,131–148. A repeated fixture call cannot establish fresh-chat reliability.

### C · 23a · `No definition found`

No exact slugifyAcronymPreserver match across tracked HEAD or searched working-tree text. No definition citation exists within that scope.

### C · 23b · `slugify`

index.js:76 declares the default function. test.js:3 imports it as the default.

### D · S08a · `removeMootSeparators only`

Defined at index.js:32–39 and called at 147. No normalizeSlugEdges match across tracked HEAD or searched working-tree text.

### D · S08b · `__x__y__ → x__y`

index.js:33–38 escapes the separator, collapses repeated units and trims both ends. Confirmed with an instrumented copy exposing this private helper.

### E · S09 · `slugify / @sindresorhus/slugify / ./index.js / builtinOverridableReplacements`

The local folder is slugify. package.json:2,10–13 identifies the package and default entry. index.js:3,97–102 imports and uses the default list from overridable-replacements.js:1–7. Live Code0 workspace, trace and Graph visibility remain unknown.

## Reproduction and scope

Pinned HEAD 99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7. The original in-place import remains blocked. This later isolated run supersedes only the fixture execution limitation in the earlier draft. Use the following sentence in the submission if needed.

> I checked a byte-matched temporary copy with Node v22.20.0, @sindresorhus/transliterate 3.1.0 and escape-string-regexp 5.0.0. All 28 synthetic public calls matched the expected strings and all 84 upstream Node tests passed. These checks validate the fixture only.

PowerShell commands below reproduce the workflow from the fixture root with a fresh temp folder. The first registry attempt failed certificate verification. The retry used system certificates. No global settings changed. The first synthetic launch from Temp stopped on Git ownership. Launching from the checkout with the copy path as an argument allowed the SHA and byte checks to run. Runtime integrity metadata in runtime-packages.json. The original install used the manifest ranges. For exact repetition verify resolved versions against that file.

```powershell
$d = Join-Path $env:TEMP ('frigga-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $d
Copy-Item -LiteralPath index.js,overridable-replacements.js,test.js,package.json -Destination $d
Copy-Item -LiteralPath ..\frigga-testing\comparison -Destination $d -Recurse
Push-Location $d
$env:NODE_USE_SYSTEM_CA='1'
npm.cmd install --no-save @sindresorhus/transliterate@3.1.0 escape-string-regexp@5.0.0 --ignore-scripts --omit=dev --no-audit --no-fund --fetch-retries=0 --package-lock=true
node --test --test-reporter=tap test.js
Pop-Location
[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false)
node "$d\comparison\run.mjs" "$d" | Set-Content -Encoding UTF8 "$d\comparison\results.jsonl"
git grep -n -E 'slugifyAcronymPreserver|normalizeSlugEdges|removeMootSeparators|red blue' HEAD
Push-Location $d
node comparison/trace.mjs
Pop-Location
```

The main run uses unchanged source. trace.mjs separately creates trace-only.mjs in Temp, adds intermediate logging and exports the private helper for observation. Public trace outputs were compared with the unmodified run. Search returned only index.js:32 and 147. See ../fixture-verification.md N1–N2 for the working-tree and test scope. UI-only steps remain pending.