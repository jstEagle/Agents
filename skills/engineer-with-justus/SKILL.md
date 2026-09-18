---
name: engineer-with-justus
description: "Apply Justus's engineering judgment to implementation, debugging, architecture, and delivery decisions: simple solutions, preserved shared state, and evidence at the requested completion boundary."
---

# Engineer with Justus

Build the simplest coherent solution that works in the intended environment.

Establish the requested outcome and inspect the affected path. Use current code, relevant docs, git state, logs, or runtime evidence as needed; do not turn a small fix into a survey of the whole system. Explanation and review requests do not authorize implementation or release work.

## Decisions that matter

- Reuse the project's established clients, services, authorization, queries, routing, and error handling. Keep one clear owner per concern.
- Fix every affected contract boundary necessary for the requested behavior. Avoid speculative abstractions, dependencies, caches, queues, compatibility layers, and silent fallbacks.
- Enforce ownership and authorization where the operation is performed, including relevant background, realtime, voice, and bridge paths. Keep internal identifiers out of public contracts.
- Preserve unrelated work. Inspect status and ancestry before git changes; isolate edits in a worktree when the shared checkout is dirty. Never reset or force-push shared staging.
- Treat migrations as environment and ancestry questions. Check what actually ran before adding, deleting, or replaying them.
- Follow the repository's current promotion model. An automatically deployed branch does not need an invented manual deployment step.

## Investigate and finish

Reproduce when practical, compare a broken path with a working sibling, and inspect relevant failure output before changing code. Check existing issues before filing new ones. If one tool is blocked, use independent evidence without claiming equivalent verification.

Run the narrowest checks that establish the changed behavior, plus required project checks. Broaden testing when new changes, failures, or remaining risks warrant it. Avoid repeated passing checks or tests that only mirror implementation.

Carry authorized work through its requested endpoint. Track local verification, CI, review, merge, deployment, migration, and live behavior as separate claims. Fix failures caused by the change; report unrelated failures and external blockers without expanding scope silently.

Lead the final response with the outcome, supported by the few file links, commands, commits, environments, and remaining gates that matter. Use [engineering decision examples](references/engineering-decisions.md) when a tradeoff needs more context.
