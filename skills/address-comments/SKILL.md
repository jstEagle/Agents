---
name: address-comments
description: "Resolve review feedback on specified GitHub PRs: verify each claim, fix justified issues, reply with evidence, and resolve addressed threads. Use for one-time cleanup; use babysit for recurring review checks."
---

# Address PR Comments

Handle every actionable review item on the supplied PRs. A review comment is a claim to check, not an instruction to apply blindly.

Resolve an unspecified “this PR” from the current branch using `gh pr view --json number,url,headRefName,baseRefName`. Keep a separate ledger for each PR.

## Collect and decide

Fetch the current head/base, diff, checks, formal reviews, top-level comments, and GraphQL review threads. Paginate threads and their comments; a first page or flat comment list cannot prove completeness. Ignore resolved threads unless they regressed or the user requested a broader audit.

For each item, inspect the relevant code and classify it as a justified change, already addressed/non-actionable, or an unresolved question. Record a reason. Investigate routine ambiguity yourself; ask only when the missing answer changes the intended behavior or scope.

## Fix and close

For Wyatt web/backend batch PRs, first read the current checkout's `.ai/workflows/wyatt-delivery.md`. Coordinate actionable feedback with the Mini controller; return delegated fixes through verified main/staging source landing and durable Burnpile submission. Do not publish independently to a controller-owned production branch, merge it, or resolve a thread before the verified fix or explanation is visible. The controller rebuilds the candidate and obtains current CI and actual human GitHub approval. Mobile-only and other project workflows remain unchanged.

- Make the smallest coherent patch and run verification that exercises the concern. Add tests when they protect meaningful behavior.
- Preserve unrelated staged and working changes. Use an isolated worktree when needed.
- Publish to the correct PR head through the repository's current branch workflow. Do not infer a release or cross-branch promotion from the request to address comments.
- Reply with the change and evidence, or explain why no change is justified. Resolve only after the fix or explanation is visible. Leave unresolved questions open with the specific blocker.
- For GitHub GraphQL, `resolveReviewThread` takes the thread ID as `ID!`. Top-level comments may have no resolution action; record their disposition instead.

Where an authorized release requires propagation to other branches, compare the accepted fix on those branches and report parity separately. Never reset or force-push a shared branch to obtain parity.

Re-fetch review threads and checks after the last push and reply. Report each PR's head, what was handled, remaining items, verification, and external gates. Resolved comments do not imply approval, passing CI, merge, or deployment.
