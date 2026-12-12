# Screen checks · Save evidence in captures/

Start with baseline.txt and the Chat header in START-HERE.md. Click Extensions → installed Code0 entry to read version if shown. Capture details and the chat model control without changing either. Use a screenshot per stage with workspace and time visible. Record missing controls, access errors, filters and elapsed refresh time. Do not infer an unseen state from source.

## Indexing

- **02** · Click Code0 → Files → Show Indexing Status if present. Compare the repository path with the open slugify folder and read the actual state, counts and errors. Capture the status panel and path. Do not initiate a rebuild.
- **S09 / E** · Click the workspace label or inspect its tooltip and Explorer root. Compare the E answer with the path and package.json entry, then carry the same workspace through Functions and Graph. Capture the header, package fields and E response separately. No workspace label means UI identity remains unverified.
- **03, optional after chat** · Once saved and indexed, capture the panel, run Command Palette → Developer: Reload Window once, reopen the same panel and compare path, initial and settled state. Capture before and after. An incomplete starting index cannot prove persistence.
- **04, optional** · With work saved, use File → Open Recent to select an existing approved second workspace, inspect Chat, then return to slugify. Compare each label to Explorer. Capture all three states without sending other project content.
- **01, deferred** · Only in a separately planned sign-in test, use account menu → Sign Out then Sign In once. Compare signed-out prompt with restored session. Capture both without identity or tokens. Skip for this batch.

## Git Tree · fast read-only checks

- **17** · Click Code0 → Git Tree and refresh if offered. Compare branch to fresh `git branch --show-current`. Capture both together.
- **18** · Open working changes and expand the list. Compare paths, change types and untracked visibility with `git --no-optional-locks status --short --untracked-files=all`. Capture list, filter/scope and terminal. A tracked-only view may omit untracked files. A VS Code branch badge alone is insufficient.

## Functions

- **13 / S09** · Click Functions → available feature → trace or file list → index.js → slugify if offered. Compare the target to index.js:76. Capture overview, selection, trace and opened destination or the deepest visible screen.
- **14** · Return to the feature and select slugifyWithCounter if offered. Compare with index.js:161–166. Capture the trace and destination, or the overview with available options. An overview alone leaves both export checks blocked.

## Graph

- **15 / S09** · Click Graph → index.js. Inspect visible dependencies and follow overridable-replacements.js if exposed. Compare the target and binding with index.js:3,97–102. Capture selected node, filters, edge label and destination or visible neighborhood. For S09 record whether Functions and Graph refer to the same implementation, distinguishing feature, file and symbol views.
- **16** · Select test.js, look for the implementation relation and follow it if available. Compare destination with test.js:3. Capture the selection and result. Record “not exposed in this view” if absent. Only claim a wrong target when navigation actually demonstrates one.

## Custom agent

- **24** · During coordination, expand the native specialist call under Chat and open its report. Compare requested helper, repository, task and returned run ID. Capture dispatch and completed report. An assistant statement of intent alone adds no evidence. Keep the prior Pass.

## Automatic trigger

- **25** · Open Tasks or the automation status view and inspect existing trigger details and history. Compare repository, event type, enabled status and timestamps. Capture the matching configuration and history, or the missing prerequisite. Only if already configured for a harmless read-only event, perform that event once and capture event time plus a new linked automatic run ID. Skip events requiring writes, settings changes, pushes or external sends. Manual runs and other repositories do not count.

## Git Tree · deferred human transition

- **19 / 20 / S10** · No edit during preparation or core capture. Only in a later authorized human session with no existing tracked changes, record T0. At T1 the human adds one temporary comment to index.js and saves. At T2 the human undoes just that comment and saves. Never reset, clean, stage, remove works/ or overwrite other changes. If another edit intervenes, stop and record it.
- At **each** stage run the commands below anew, click Git Tree → Refresh → working changes → index.js if listed. Capture terminal and UI together as S10-T0/T1/T2. Compare branch, tracked delta, untracked entries and elapsed time until visible. T1 should show only the intended tracked change. T2 should match T0, including any pre-existing untracked state. Record 20’s clean-state claim only with empty fresh status. These shared screenshots document one transition, never multiple independent trials.

```powershell
git rev-parse HEAD
git branch --show-current
git --no-optional-locks status --short --untracked-files=all
git diff HEAD -- index.js
```
