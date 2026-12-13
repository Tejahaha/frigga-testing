# Fixture verification · Batch 2

**37 of 37 checks matched.** They ran Slugify itself, not Code0, and establish the reference answers only.

| Item | Value |
|---|---|
| Commit | `99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7` |
| Tracked changes | None. The existing untracked `works/` folder was left alone. |
| Runtime | Node 22.20.0 in a separate copy with its own dependencies |
| Source match | index.js, test.js, package.json and overridable-replacements.js compared byte for byte before the run |
| Runs | 13 December 2026 at 14:15 IST, then again during assembly with identical records |
| Records | [fixture.jsonl](evidence/fixture.jsonl), produced by [verify.mjs](evidence/verify.mjs) |

The checks cover 33 of the 40 case IDs. Four cases have two checks each. FUN-04, FUN-05, FUN-06, ROB-01, ROB-02, ROB-04 and ROB-05 have none, because they concern source locations or Code0's own behavior.

The checks confirm returned values and exceptions. Intermediate strings and the counter's map and set are derived from the source. The SyntaxError wording in NEG-07 belongs to this Node version.

## Results

| Case | Input | Expected and actual | Result |
|---|---|---|---|
| NEG-01 | `null` | `` TypeError: Expected a string, got `object` `` | Match |
| NEG-02 | `undefined` | `` TypeError: Expected a string, got `undefined` `` | Match |
| NEG-03 | `123` | `` TypeError: Expected a string, got `number` `` | Match |
| NEG-04 | `{}` | `` TypeError: Expected a string, got `object` `` | Match |
| NEG-05 | `[]` | `` TypeError: Expected a string, got `object` `` | Match |
| NEG-06 | `["foo",{"separator":".","preserveCharacters":["."]}]` | `` Error: The separator character `.` cannot be included in preserved characters: . `` | Match |
| NEG-07 | `slugify('foo', {separator: })` | `SyntaxError: Unexpected token '}'` | Match |
| NEG-07 | `["foo",{"separator":"_"}]` | `foo` | Match |
| NEG-08 | `git ls-files slugifyOptions.js` | `(empty string)` | Match |
| BVA-01 | `["   "]` | `(empty string)` | Match |
| BVA-02 | `["q"]` | `q` | Match |
| BVA-03 | `["Q"]` | `q` | Match |
| BVA-04 | `["----"]` | `(empty string)` | Match |
| BVA-05 | `["---A---B---"]` | `a-b` | Match |
| BVA-06 | `["BAR and baz",{"separator":""}]` | `barandbaz` | Match |
| BVA-07 | `["a + U+0301 × 100",{"customReplacements":[["a + U+0301 × 100","done"]]}]` | `done` | Match |
| BVA-08 | `["a + U+0301 × 101"]` | `RangeError: Cannot normalize more than 100 consecutive combining marks` | Match |
| OUT-01 | `["HTML5Parser"]` | `html-5-parser` | Match |
| OUT-02 | `["foo bar",{"separator":"$&"}]` | `foo$&bar` | Match |
| OUT-03 | `["IDValue"]` | `id-value` | Match |
| OUT-04 | `["azure moon",{"separator":"~"}]` | `azure~moon` | Match |
| OUT-05 | `["Foo Bar"]` | `foo-bar` | Match |
| OUT-06 | `["abc123",{"stripNumbers":true}]` | `abc123` | Match |
| FUN-01 | `["Foo & Bar!"]` | `foo-and-bar` | Match |
| FUN-02 | `c('Hi'),c('hi'),c.reset(),c('Hi')` | `["hi","hi-2","undefined","hi"]` | Match |
| FUN-03 | `["& 🦄",{"customReplacements":[["&","RockAndRoll"]]}]` | `rock-and-roll-unicorn` | Match |
| FUN-03 | `["& 🦄",{"customReplacements":[["&","RockAndRoll"]],"transliterate":false}]` | `rock-and-roll` | Match |
| ROB-03 | `["FooBar"]` | `foo-bar` | Match |
| ROB-03 | `["FooBar",{"lowercase":false}]` | `Foo-Bar` | Match |
| DBG-01 | `["@",{"customReplacements":[["@","HelloWorld"]]}]` | `hello-world` | Match |
| DBG-02 | `["..A....B..",{"separator":"..","preserveCharacters":["."]}]` | `a..b` | Match |
| DBG-03 | `["foo","foo 2","foo"]` | `["foo","foo-2","foo-3"]` | Match |
| DBG-04 | `["Tea","Tea"]` | `[["tea","tea"],["tea","tea-2"]]` | Match |
| REL-01 | `["getAPIsNow"]` | `get-apis-now` | Match |
| REL-02 | `["Fön",{"locale":"sv"}]` | `fon` | Match |
| REL-03 | `["BlueRiver",{"separator":"_","lowercase":false}]` | `Blue_River` | Match |
| REL-03 | `["BlueRiver",{"separator":"_","lowercase":false,"decamelize":false}]` | `BlueRiver` | Match |

## Run it again

The fixture folder has no installed dependencies, and Code0's own attempt to run it there stopped on a missing package. Use a separate runtime copy, prepared as described in the [Batch 1 procedure](../../comparison/answers.md#reproduction-and-scope). From the Slugify root

```sh
node ../frigga-testing/qa-report/batch-2/evidence/verify.mjs <runtime copy>
```
