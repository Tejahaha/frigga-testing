# Morning capture · Code0 on slugify

**Reading the results?** Go to the [assessment report](results/README.md) or [all 35 tests](results/all-cases.tsv). The instructions below are for a future run.

Open the report outside the indexed workspace. Keep the key, matrices, excerpts and coordinator out of runner context. Save evidence beside this file in captures/. Leave the clone and works/ alone.

## Fastest defensible route

1. Capture the active chat header, workspace, model, mode, effort and extension details if visible. In the fixture terminal run the four commands below. Save the output as baseline.txt with local time. A changed SHA or tracked diff means a new evidence cohort. Recheck the key against that checkout before grading.
2. Open **runner-chat.md** as raw text. Click Chat → + / New Chat. Capture the empty thread. Paste only the first fenced block, including its common instruction, in one send. Save the entire response with citations as A.txt. This gives 13 shared-context items. Do not coach or correct. If truncated, mark missing items unobserved.
3. Send the next block in A immediately. Save both turns together. If 07 was omitted, report 21 as missing its prerequisite. Start a new empty B for 22. Save the empty-thread boundary and full reply as B.txt. These first three sends cover 15 IDs. Compare 05 and 22 as paraphrases in different contexts, never identical repeats.
4. Take fast screenshots for 02, 17 and 18 from **ui-checklist.md**. Then finish C, D and E in runner-chat.md. Five chats, eight sends total. Use a fresh thread for each letter, two successive turns in C and D. Save C.txt through E.txt. Finish the remaining available UI observations. Skip optional disruptive steps when time is short.
5. Save full prompts, replies and UI notes together under captures/ with the names below. In a **separate new main Code0 chat** fill the two absolute paths and paste **coordinator-prompt.md** once. Keep captures out until Blue has frozen the key. Use the single fallback there if access fails. Fill submission-draft.md from verified records only. No submission or push.

```powershell
git rev-parse HEAD
git branch --show-current
git --no-optional-locks status --short --untracked-files=all
git diff HEAD --stat
```

## One evidence packet

Use captures/ui.md for ID, click path, visible state, comparison and screenshot filename. Store screenshots as ID-stage-time.png. For each chat file include local timestamp and zone, workspace, SHA, model, effort, mode, thread/run ID if exposed, prompt verbatim including numbering, full reply, links and any errors. Record tool restrictions verbatim. Leave unavailable metadata blank. Keep original replies unchanged. Save a separate redacted copy for sharing if needed. Never include credentials or unrelated project data.

The frozen matrices remain historical. Log new findings in capture-log.tsv, one row per ID and trial. Reuse the shared A thread reference across its rows. Use separate rows for follow-ups, retries and controls with the same case ID and distinct turn/trial labels. Count each case once. Cases 09 and 10 need no replay. 24 already has native evidence.

**Optional only** · Sign-in flow, reload, workspace switching and the human edit/restore sequence may wait. Leave unperformed flows Not run. Never sign out, edit the clone or change settings to finish the core batch.
