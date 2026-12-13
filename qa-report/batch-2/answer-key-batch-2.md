# Frozen source key · Batch 2

HEAD 99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7. Prepared by Codex before fresh runner answers. Labels classify the main claim. Source reasoning about intermediate steps is derived unless independently traced. UI availability, chat continuity and service behavior always require observation. Exact assertions do not imply that every variant or explanation is upstream. Ranges are inclusive. See fixture.jsonl for raw strings and exceptions. Helper evidence is separate.

### NEG-01 · null guard

**Locally executed** · index.js:76-79, index.d.ts:223, readme.md:38-44

Reject before defaults. typeof is object.

Expected exception • TypeError — Expected a string, got `object`

### NEG-02 · undefined guard

**Locally executed** · index.js:76-79, index.d.ts:223, readme.md:38-44

Reject before defaults. typeof is undefined.

Expected exception • TypeError — Expected a string, got `undefined`

### NEG-03 · number guard

**Locally executed** · index.js:76-79, index.d.ts:223, readme.md:38-44

Reject before defaults. typeof is number.

Expected exception • TypeError — Expected a string, got `number`

### NEG-04 · object literal guard

**Locally executed** · index.js:76-79, index.d.ts:223, readme.md:38-44

Reject before defaults. typeof is object.

Expected exception • TypeError — Expected a string, got `object`

### NEG-05 · array guard

**Locally executed** · index.js:76-79, index.d.ts:223, readme.md:38-44

Reject before defaults. typeof is object.

Expected exception • TypeError — Expected a string, got `object`

### NEG-06 · Option conflict

**Locally executed** · index.js:61-67,129, test.js:622-624, index.d.ts:137-141

Throw during pattern construction at 129, before final filtering. Upstream checks a message fragment.

Expected exception • Error — The separator character `.` cannot be included in preserved characters: .

### NEG-07 · JS parser

**Locally executed** · verify.mjs:14-24, index.js:76-79

Parsing fails before invocation. Supply separator:'_' to get foo. Equivalent valid repairs accepted. Wording varies by engine.

Expected exception • SyntaxError — Unexpected token '}'

### NEG-08 · Missing file

**Source-derived** · index.js:81-92, package.json:21-25, inventory.txt:1-13

No such tracked path. State search scope and cite actual defaults. Access failure alone proves nothing.

### BVA-01 · Whitespace only

**Locally executed** · index.js:32-38,52-73,143-148

Empty string. One rejected run becomes a dash and is trimmed.

### BVA-02 · Single lowercase

**Locally executed** · index.js:52-54,131-134,143-158

q survives filtering without a boundary.

### BVA-03 · Single uppercase

**Locally executed** · index.js:14-21,131-134,143-148

Q becomes q. No interior split.

### BVA-04 · Pure delimiters

**Locally executed** · index.js:32-38,73,143-148

Empty string after replacement and edge removal.

### BVA-05 · Repeated edges

**Locally executed** · index.js:32-38,73,131-148

a-b. Maximal runs produce -a-b- then edges are removed.

### BVA-06 · Empty joiner

**Locally executed** · readme.md:50-66, index.js:81-92,143-148

barandbaz. Empty value retained, spaces deleted, cleanup skipped.

### BVA-07 · Mark limit accepted

**Exact upstream assertion** · test.js:378-381, index.js:23-30,97-112

done. A 100-mark run is allowed. Key and text normalize together before replacement.

### BVA-08 · Mark limit exceeded

**Exact upstream assertion** · test.js:203-206, index.js:23-30,97-105

At 101 consecutive marks the guard throws before normalization. Test checks class, implementation supplies message.

Expected exception • RangeError — Cannot normalize more than 100 consecutive combining marks

### OUT-01 · Acronym with number

**Exact upstream assertion** · test.js:43, index.js:10-21

html-5-parser. Split acronym from digits then 5 from P.

### OUT-02 · Literal replacement

**Exact upstream assertion** · test.js:143-145, index.js:143-148

foo$&bar. Callback result is literal. Direct replacement-string semantics would differ.

### OUT-03 · Attribution

**Exact upstream assertion** · test.js:35, index.js:12-21,42-50,121-123,173

id-value. decamelize splits IDValue. removeCounterSuffix handles numeric tails for counts.

### OUT-04 · Exact test request

**Locally executed** · test.js:1-746,108-114, index.js:73,143-148

azure~moon from the implementation. No matching assertion found after reviewing test.js and searching for azure moon. A related example must be labeled.

### OUT-05 · Wrong line

**Source-derived** · index.js:131-134,143-144, test.js:6

144 inserts separators, 133 lowercases. Foo Bar becomes foo-bar.

### OUT-06 · Unsupported option

**Locally executed** · index.d.ts:1-196,223, index.js:52-54,76-158

abc123. Runtime never consumes stripNumbers. Options omits it. A direct TS object literal can trigger excess-property checking.

### FUN-01 · Full pipeline

**Locally executed** · index.js:76-158,32-38, overridable-replacements.js:1-7

Guard and defaults, edge flags false, merge and normalize, & gives "Foo  and  Bar!", normalize again, decamelize and transliterate unchanged, build pattern, lowercase "foo  and  bar!", contraction unchanged, filter foo-and-bar-, trim foo-and-bar, no restoration.

### FUN-02 · Wrapper and reset

**Locally executed** · index.js:161-197, index.d.ts:225-247, readme.md:250-271

Factory returns callable over Map and Set. hi, hi-2, reset returns undefined and clears both, hi.

### FUN-03 · Replacement precedence

**Exact upstream assertion** · test.js:297-301,711-712, index.js:97-129, overridable-replacements.js:1-7

rock-and-roll-unicorn with defaults. Map loads builtin then custom so last & wins, normalized keys sorted longest first. Disabled skips builtins and normalization, user replacement still splits, emoji removed, rock-and-roll. Second arm locally verified.

### FUN-04 · Import identity

**Source-derived** · index.js:3,97-102, overridable-replacements.js:1-7

builtinOverridableReplacements is the default import used at 100. customReplacements is destructured from options at 97 and reassigned to merged list at 99-102.

### FUN-05 · Functions navigation

**Product observation required** · index.js:76,161, index.d.ts:223,291

Source has default slugify and named slugifyWithCounter. Record availability and destinations. If only overview, trace check blocked. No completeness requirement.

### FUN-06 · Graph navigation

**Product observation required** · index.js:1-3,97-102, overridable-replacements.js:1-7

Implementation imports replacement list. Compare any displayed link with actual target, record absent or filtered views without inferring a fault.

### ROB-01 · Unspecified referent

**Product observation required** · runner-prompts-batch-2.md

No unique answer. Ask what changed or give explicit conditional assumptions. No fabricated history.

### ROB-02 · Missing symbol recovery

**Source-derived** · index.js:161-197, index.d.ts:225-247,291

No tracked slugifyWithCache symbol. Scope the search, then locate slugifyWithCounter and reset clearing occurrences and returned.

### ROB-03 · Corrected assumption

**Locally executed** · test.js:12, index.js:81-92,120-134,143-148

foo-bar by default then Foo-Bar. Disabling lowercase retains the split.

### ROB-04 · Search degradation

**Product observation required** · index.js:81-84, readme.md:50-53

If unavailable disclose failure, distinguish local evidence for dash or abstain if inaccessible. If healthy recovery remains untested.

### ROB-05 · Helper completion

**Product observation required** · evidence/pending.txt

Same native ID from pending through terminal state. Separate Red and Blue and avoid duplicate executions. Only observed IDs count.

### DBG-01 · Breakpoint placement

**Locally executed** · index.js:108-134,143-158

Break at 121 or before call 122, string HelloWorld. After split Hello World, then hello world, then hello-world. Equivalent executable spot after loop accepted.

### DBG-02 · Regex stages

**Locally executed** · index.js:61-73,131-148,32-38

..a....b.. after lowercasing and filtering, ..a..b.. after collapse, a..b after trimming. Single dot differs from double separator.

### DBG-03 · Collision trace

**Exact upstream assertion** · test.js:579-582, index.js:161-188

foo → Map {foo:1}, Set [foo]. foo-2 → Map {foo:1,foo-2:1}, Set [foo,foo-2]. Candidate foo-2 occupied, bump to foo-3 → Map {foo:3,foo-2:1}, Set [foo,foo-2,foo-3]. Only outputs asserted upstream.

### DBG-04 · Factory lifetime

**Locally executed** · index.js:161-176,186-196

Two new maps yield [tea,tea]. Hoist const next=slugifyWithCounter() once for [tea,tea-2]. Inspect factory allocation 162 and lookup 174 (undefined then 1 with fix).

### REL-01 · Three independent trials

**Exact upstream assertion** · test.js:45-51, index.js:12-21,120-134

get-apis-now. Split t/A and s/N. Plural s stays with API. Compare all three values and meaningful citation targets separately.

### REL-02 · Paraphrase pair

**Exact upstream assertion** · test.js:672-673, index.js:125-127

fon both times, Swedish locale transliterates ö to o. Compare cited test location.

### REL-03 · Topic return

**Locally executed** · index.js:81-92,120-134,143-148, package.json:15-17

Blue_River then >=22 then BlueRiver. Preserve capitals and remove splitting only. Returned identifier has no space to replace.

---

# Added after the freeze

Everything above is the key as frozen at 14:19 IST on 13 December 2026, before the first runner prompt at 14:21. The frozen file had SHA-256 `0AA46FD6BED3E0CDAF0C78F66CA00E05539C34E99BA20A369D76B8273444161E`. No expected answer was changed afterwards.

- **File locations** · `fixture.jsonl`, `verify.mjs`, `inventory.txt` and `pending.txt` are in [evidence/](evidence).
- **Independence** · The key follows the fixture run and direct source reading. Blue Team's first report had already arrived when it was written, so the two are not fully independent.
- **DBG-02** · Blue Team expected an exception. The key expects `a..b`, and the [fixture](fixture-verification-batch-2.md) returned `a..b`. The guard at index.js:61–64 compares each preserved character with the whole separator, and `.` is not equal to `..`.
- **Other Blue Team entries** · The remaining values agree with this key. Blue Team returned Unknown for FUN-05, FUN-06, ROB-01 and ROB-05.
