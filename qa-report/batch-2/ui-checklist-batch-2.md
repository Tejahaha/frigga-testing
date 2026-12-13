# Screen and manual checks · Batch 2

Before starting, remove the saved Frontend State Tracker instruction from the Code0 agent profile. Record the Code0 version, model, effort and mode. Save a screenshot at each step, because Batch 2 has none.

## Chat · one session needed

- [ ] **REL-02** · Open a new empty chat and send the [second wording](runner-prompts-batch-2.md#i--new-chat--rel-02-second-wording). Save the reply, citations, time and tokens. Compare it with the [first wording](evidence/replies/REL-02-wording-1.txt).

## Functions

- [ ] **FUN-05** · Select the Slugify feature. Record whether a trace appears and whether `slugify` and `slugifyWithCounter` can be opened. If the view is empty, record the full message.
- [ ] **OBS-01** · If the view is empty again, open Graph with the same repository filter and capture both screens together.

## Graph · optional

- [ ] **FUN-06** · Already observed. A screenshot would strengthen it. Select `overridable-replacements.js` and record whether the node opens a file.

## Helpers · optional

- [ ] **Evidence Judge** · Give it the saved replies and the answer key for a second opinion on the grades. This adds no new runner result.

## Already captured

| Check | Result |
|---|---|
| Functions overview | 1 feature, 4 files, no trace |
| Graph, Files view | 3 nodes, 2 import edges, 2 unconnected files hidden |
| Helper run reconciliation, ROB-05 | One dispatch and one completion for `s1797151729523287` |

Checks left over from the first 35 cases are in the [original checklist](../../ui-checklist.md).
