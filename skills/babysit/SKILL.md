---
name: babysit
description: "Monitor specified GitHub PR reviews with a thread heartbeat, handle justified feedback, and re-request reviews. Defaults to three cycles ten minutes apart; use for an explicit recurring PR-review request."
---

# Babysit PR Reviews

Own a bounded review-follow-up loop for exactly the requested PRs. If none are named, use the PR just created in this task. Ask for an identifier only when neither source identifies the target.

## Watcher

Use the available automation tool to create or update one heartbeat attached to this task. Inspect existing automations before creating another. Default to an immediate first pass and two further passes ten minutes apart, with a hard stop after three total cycles unless the user sets another limit.

Persist the cycle count, PR URLs, last heads, handled items, and stop condition in the watcher state. Stay quiet while nothing actionable changes. Report meaningful fixes, failures, required input, or completion. If scheduling is unavailable, complete the immediate pass and state that no background watcher exists.

## Each cycle

For Wyatt web/backend batch PRs, first read the current checkout's `.ai/workflows/wyatt-delivery.md`. The Mini controller owns production branch updates and merges. Diagnose feedback and return delegated fixes through verified main/staging source landing and durable Burnpile submission; do not independently amend, restack, force-push, or merge the batch branch. The rebuilt candidate needs current CI and actual human GitHub approval. This exception does not alter mobile-only or other project workflows.

Refresh every PR's current head, paginated review threads, requested changes, new actionable top-level comments, review decision, and checks. Use explicit repository and PR arguments, especially in detached worktrees.

Use `address-comments` for diagnosis, narrow fixes, evidence-backed replies, and resolution. Keep each PR's edits isolated. A stale or incorrect comment still needs a reasoned disposition; ambiguous product decisions remain open.

After a changed head or newly handled feedback, re-request the relevant human/team review using supported GitHub actions. Trigger bots only through a verified repository convention. Do not repeat requests for unchanged state. If authorized release work requires branch propagation, verify the accepted fixes across the required branches without overwriting unrelated work.

Re-query live thread state after publishing and resolving. Record head SHA, unresolved count, checks, review-request state, and blockers. A clean thread list is different from approval or a successful deployment.

## Finish

Stop early when all scoped feedback is handled and required re-requests are complete, when the user stops the watcher, or at the cycle limit. At the limit, report unresolved items with their exact blockers rather than extending the loop silently.

Fetch final state, disable or delete this heartbeat, and report per-PR unresolved counts, heads, reviewers requested, and any remaining gates. Do not disable unrelated automations.
