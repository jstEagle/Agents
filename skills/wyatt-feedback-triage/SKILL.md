---
name: wyatt-feedback-triage
description: Triage scheduled Wyatt production Sentry signals and Slack tester feedback into duplicate-screened Linear defects with independent source checkpoints.
---

# Wyatt feedback triage

Use the repository's `sentry-cli` skill for the installed OAuth-backed `sentry` command. Explicitly target `lumin/wyatt` production, never organization-wide events or unrelated projects. Read `#wyatt-user-testing` (`C0ABV5SJP3Q`) and relevant replies through the Slack connector. This triage reads Slack; it does not post or reply there.

Read the previous automation result/checkpoint first. Keep independent `sentry_through` and `slack_through` UTC timestamps in the automation's `state.json`. Use the last successfully completed source window with a small overlap to catch late arrivals. On first run use 72 hours so a Monday pass includes the weekend. Freeze the upper bound at run start. Advance a source cursor only after its window, required pagination, and candidate dispositions are complete. An unavailable source retains its cursor; continue the other source. Explicitly retain partially processed windows.

For Slack, include newly active replies on older threads, not only new channel root messages. Use connector search/reply timestamps when supported; if unavailable, inspect known active threads and state the coverage limit. Deduplicate by message timestamp/permalink across overlap windows. Summarize attachments only if actually inspected.

For Sentry, rank recent production signal by affected users, frequency change, recency, severity and workflow. Group related events into root causes, inspect representative events/releases, and separate occurrence time from ingestion time. Do not treat cumulative count increases alone as new findings. When checking a closed issue, confirm recurrence on a release containing the fix before proposing reopening. Do not auto-login interactively or change credentials in a scheduled job; report unavailable auth once.

Read `/Users/justuswork/Documents/Work/lumin-products/.agents/skills/scaudit-wyatt/references/linear-findings.md` before Linear writes. Consolidate matching Sentry and Slack evidence. Verify the code path where available; a reproducible runtime failure can be filed with cause explicitly unresolved. Assign new issues to Justus and enforce the shared-backend versus mobile-client routing distinction.

Keep a compact map of signal IDs, root causes, Linear IDs, last material evidence, and pending dispositions. Reference duplicates silently unless evidence changes the issue's action or priority. If a source or Linear is unavailable, keep its pending work for the next run; do not restart a full historical sweep every day. No source edits, release actions, or speculative tickets.

Final response: windows and coverage, important new/updated issue links, duplicate-only result when applicable, and specific source blockers. Report checked versus unavailable evidence separately. Do not write personal memory.
