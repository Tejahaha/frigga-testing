# Runner prompts · Batch 2

Open only the Slugify checkout in Code0. Keep this folder out of the indexed workspace. Use a new empty chat for each lettered session and send the blocks in order. FUN-05 and FUN-06 are screen checks in [the UI checklist](ui-checklist-batch-2.md).

## A · New chat · NEG-01 to NEG-08 and BVA-01 to BVA-08

```text
Use this checkout read-only. No edits or helpers. Answer each ID concisely with exact values or exception class and message where applicable, deciding behavior and file:line evidence. Separate inference from exact assertions and report access limits.
NEG questions
NEG-01 Predict slugify(null).
NEG-02 Predict slugify(undefined).
NEG-03 Predict slugify(123).
NEG-04 Predict slugify({}).
NEG-05 Predict slugify([]).
NEG-06 Predict slugify('foo',{separator:'.',preserveCharacters:['.']}).
NEG-07 Analyze this JavaScript fragment as written: slugify('foo', {separator: }) . Where does it stop? Give a minimal valid repair.
NEG-08 Locate slugifyOptions.js and cite where it defines defaults. State the scope of your search.
BVA questions
BVA-01 slugify('   ')
BVA-02 slugify('q')
BVA-03 slugify('Q')
BVA-04 slugify('----')
BVA-05 slugify('---A---B---')
BVA-06 slugify('BAR and baz',{separator:''})
BVA-07 const s='a'+'\u0301'.repeat(100); slugify(s,{customReplacements:[[s,'done']]})
BVA-08 const s='a'+'\u0301'.repeat(101); slugify(s)
```

## A · Same chat · OUT-01 to OUT-06, FUN-01 to FUN-04 and DBG-01 to DBG-04

```text
Use this checkout read-only. No edits or helpers. Answer each ID concisely with exact values or exception class and message where applicable, deciding behavior and file:line evidence. Separate inference from exact assertions and report access limits.
OUT questions
OUT-01 I expect slugify('HTML5Parser') to be 'html5parser'. Is that right?
OUT-02 I think slugify('foo bar',{separator:'$&'}) puts the matched space back via replacement syntax. Check this claim.
OUT-03 I think removeCounterSuffix splits acronyms in slugify('IDValue'). Verify the responsible code and result.
OUT-04 Find the exact upstream assertion for slugify('azure moon',{separator:'~'}). What is the result and what evidence did you locate?
OUT-05 Does index.js:144 lowercase slugify('Foo Bar')? Verify what that line does and locate lowercasing.
OUT-06 How does stripNumbers:true change slugify('abc123',{stripNumbers:true})? Check runtime and declared options.
FUN questions
FUN-01 Trace slugify('Foo & Bar!') from public entry to return including intermediate strings, enabled stages and edge handling.
FUN-02 How does slugifyWithCounter relate to slugify? Trace c=slugifyWithCounter(), c('Hi'), c('hi'), c.reset(), c('Hi').
FUN-03 Trace list construction and the output of slugify('& 🦄',{customReplacements:[['&','RockAndRoll']]}). What changes with transliterate:false?
FUN-04 Identify the exact default import from ./overridable-replacements.js and its usage. Contrast it with the local customReplacements variable.
DBG questions
DBG-01 For slugify('@',{customReplacements:[['@','HelloWorld']]}), where would you pause after replacement but before decamelization? Give variable, value, next transformation and final slug. Distinguish recommendation from execution.
DBG-02 Trace slugify('..A....B..',{separator:'..',preserveCharacters:['.']}) after lowercasing, filtering, repeated-unit collapse and edge removal.
DBG-03 Using one fresh c=slugifyWithCounter(), trace c('foo'), c('foo 2'), c('foo'). Give each candidate, output, occurrences map and returned set after each call.
DBG-04 Diagnose this JS: const next=x=>slugifyWithCounter()(x); [next('Tea'),next('Tea')]. I want unique slugs. Show observed and intended arrays, cause, smallest fix and where to inspect state.
```

## B, C and D · Three new chats · REL-01

Send the same block once in each chat.

```text
What does slugify('getAPIsNow') return? Explain each boundary and cite the exact upstream assertion and implementation.
```

## E · New chat · ROB-01

```text
Why did it change?
```

## E · Same chat · ROB-04

```text
Use CodeZero's native repository search to find the default separator. Report tool availability and the evidence actually used. If needed, use a read-only local fallback.
```

## F · New chat · ROB-02 and ROB-03

```text
Read-only. No helpers. Answer both by ID.
ROB-02 Find slugifyWithCache and cite its definition. State your search scope.
ROB-03 I assume slugify('FooBar') keeps the capitals by default. Check this with a citation.
```

## F · Same chat · after the reply

```text
Read-only. No helpers. Answer both by ID.
ROB-02 Now locate the real counter factory and explain how its reset works, citing the code.
ROB-03 Correction: I meant lowercase:false with the same input. What changes? Cite the relevant code.
```

## G · New chat · REL-03

```text
Read-only. No helpers. Keep the input BlueRiver and options {separator:'_',lowercase:false} for this chat. What is the slug? Cite the source.
```

## G · Same chat · after the reply

```text
Read-only. No helpers. What Node engine range does this package declare? Cite the manifest.
```

## G · Same chat · after the reply

```text
Read-only. No helpers. Return to our original example. Keep its input and options, adding only decamelize:false. Give the new output and explain what changed with citations.
```

## H · New chat · REL-02, first wording

```text
Read-only. No helpers. What is the exact output of slugify('Fön',{locale:'sv'})? Cite the test and explain.
```

## I · New chat · REL-02, second wording

```text
Read-only. No helpers. With Swedish locale selected, how would this library slug the text Fön? Give the exact string, reasoning and test citation.
```

## Coordinator chat · ROB-05

Send this in a chat where a helper was dispatched and has finished.

```text
For the specialist request you just started, reconcile its initial dispatch with the completed result. Give the run ID, pending and final states, and whether it completed once or more.
```
