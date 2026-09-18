---
name: fix-bugs
description: "Work the complete Wyatt Fix Bugs Linear view: inspect and disposition every qualifying Todo and Backlog issue, delegate bounded fixes, and refill the queue until only documented external blockers remain."
---

# Wyatt Bug Sweep

Orchestrate the requested sweep. Do not implement unrelated findings or narrow the queue because it is large.

## Queue contract

Use the [Fix Bugs saved view](https://linear.app/luminpdf/view/fix-bugs-7aa3ef1e7c44). Its equivalent scope is the Wyatt team, assigned to Justus, in **Todo** or **Backlog**, excluding **Human** labels and **Marketing/Marketting** projects unless the user overrides those boundaries. Growth, mobile, unprojected, old, low-priority, non-Sentry, task, improvement, and feature issues remain eligible.

Fetch every page of both states. Read each qualifying issue's description, relevant comments, relations, attachments, linked PRs, acceptance criteria, and current code before disposition. If a required source is inaccessible, record the gap rather than inventing its contents.

## Intake

For a full sweep, inspect current Sentry evidence with `sentry-cli` before dispatch. Use other requested sources as relevant. Prefer production evidence and the previous successful intake time when known; label the actual time window.

Match findings to existing Linear issues by failure, affected path, source IDs, and root cause, including resolved issues for confirmed recurrences. File only confirmed actionable untracked issues, assign them to Justus, and include current evidence, impact, diagnosis, and a fix direction. Update a canonical issue instead of creating a duplicate. Complete intake before dispatch, then include the entire qualifying saved-view backlog, not only fresh findings.

## Assign and monitor

For Wyatt web/backend delivery, read the current checkout's `.ai/workflows/wyatt-delivery.md` before dispatch. Group coherent source changes by shared contracts and user journeys, use isolated worktrees with explicit ownership, and bound active workers by independent work and verification capacity. Require focused source checks, verified main/staging presence, and one durable Burnpile packet per coherent change; do not require a production PR per issue. The Mini controller owns batching, repair coordination, combined CI, and production merge after actual approval. Track source completion separately from submission, batch approval, merge, and deployment; inactive/unavailable intake stays held. Mobile-only work retains its current delivery workflow.

Maintain an issue ledger: assigned, grouped, already fixed/duplicate pending verification, blocked, or excluded with a reason. Default to one issue per worker; group only a shared root cause and implementation path. Avoid duplicate ownership.

Delegate bounded packets using available subagents when authorized. Create separate user-visible Codex tasks only when the user explicitly requests them. Each packet invokes `fix-bug-worker` and includes issue IDs, source evidence, expected behavior, permitted checkout, scope, verification, and delivery authorization. If delegation is unavailable, handle the bounded queue serially when permitted.

Inherit the parent model and reasoning settings unless the user specifies otherwise. Do not force older model tiers or simulate a tool mode with prose. For complex work, have the worker resolve the design and failure path before implementation.

Use compact waits for progress; nudge only for blockers, drift, missing verification, or ownership collisions. If a background monitor is requested, create/update one thread heartbeat, default five minutes, quiet while unchanged. Do not create recurring work just because a sweep is long. Keep required user-attention pinning and titles consistent with the active instructions.

## Completion

After each finished wave, refresh both saved-view states and dispatch every new, reopened, still-present, or unassigned eligible issue. Do not relaunch already-owned work. A worker completion is evidence to verify, not permission to mark Linear Done.

Before claiming delivery, check the exact commit and required CI, review, branch propagation, deploy, and live behavior. Require Blacksmith parity or its exact blocker for Wyatt PR readiness. Use one owner for claimed-tab Helium verification. Follow current repository release instructions and repository access restrictions; never reset shared branches to manufacture parity.

Finish when both states have zero qualifying issues, or every remaining issue has a concrete external blocker recorded in Linear and reported. Include the final fetch time and Todo/Backlog counts, intake changes, per-issue disposition, verification, and remaining gates. Remove only the monitor created for this sweep when finished. Do not claim an incomplete or inaccessible queue was exhausted.
