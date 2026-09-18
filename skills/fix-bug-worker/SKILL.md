---
name: fix-bug-worker
description: "Complete one assigned Wyatt issue or a group sharing one root cause, from diagnosis through the authorized verification and delivery steps. Use for a bounded worker packet, not broad backlog discovery."
---

# Wyatt Issue Worker

Own the assigned issue, including a bug, feature, improvement, or verification task. Respect the packet's scope and release boundary. Mobile work is allowed when explicitly assigned from the current Fix Bugs scope; do not revive obsolete project exclusions.

Read the full Linear issue and relevant comments, evidence, acceptance criteria, linked PRs, and current implementation. An older issue need not have a current Sentry event to be valid. Confirm whether it is still unresolved, already fixed, duplicated, or blocked before editing.

Use the permitted checkout identified by the packet or project configuration and its current instructions. Do not enter or modify a repository prohibited by the user's instructions. Preserve shared changes with an isolated worktree when needed.

## Implement and verify

Trace the affected ownership and contract boundaries. Make the smallest complete change, including OpenAPI, clients, migrations, or docs only when the behavior requires them. Do not broaden the packet into queue discovery or unapproved product decisions.

Run focused checks that prove the behavior. Wyatt PR readiness requires relevant CI-equivalent Blacksmith Testbox checks through `blacksmith-testbox`, or the exact parity blocker. Keep local checks, Testbox parity, hosted CI, and live behavior distinct.

## Delivery

For Wyatt web/backend work in the Lumin products repo, first read the current checkout's `.ai/workflows/wyatt-delivery.md`. Implement in an owned isolated worktree, run focused verification, land authorized changes on main/staging, and submit one coherent durable Burnpile packet with source refs and dependencies. Do not create per-issue production cherry-pick PRs or production stacks. The Mini controller owns batch branches, repairs, combined CI, and merge after actual current human GitHub approval. Return delegated review fixes through the source/submission workflow; never independently rewrite its production branches. Observer-only/unavailable intake is held with a visible blocker, not a bypass. Mobile-only work retains its existing workflow.

Commit, push, create PRs, propagate branches, or promote releases only within the packet's authorization and current repository workflow. Do not assume direct pushes to `main` or `staging`. For non-Wyatt workflows that require a real dependent stack, use their configured stack tooling rather than changing PR bases alone.

When review follow-up is requested, use `address-comments` or `babysit`; the default recurring cleanup limit is three cycles ten minutes apart. Use verified bot triggers and re-request relevant reviews after fixes. For an authorized production promotion, verify accepted review fixes on every required branch without overwriting unrelated changes.

Coordinate browser verification with the orchestrator so one owner claims the intended Helium tab. No Computer Use fallback. If centralized review is assigned, send the exact deployed commit, URL, changed behavior, steps, and expected result instead of opening a competing browser session.

Update Linear only from confirmed evidence. A local patch is not a deployed fix. Report issue disposition, root cause, changed areas, verification, commit/PR state, required branch parity, deployment and browser evidence, Linear changes, and blockers. Include only fields relevant to the assignment.
