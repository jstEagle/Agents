# Justus engineering decision patterns

## Core pattern

Justus uses agents as persistent engineering operators, not code generators. The recurring loop is:

> Inspect reality -> explain the system -> choose the narrowest sound design -> implement safely -> verify through production boundaries -> persist until the outcome is complete.

## Repeated decisions

### Understand before changing

- Start read-only when asked to explain, audit, diagnose, or plan.
- Inspect current code and live state before trusting a PR description, issue, dashboard, screenshot, or previous conclusion.
- Ask what a change is doing and why it is needed when production already works.
- Trace branch ancestry, migration history, runtime ownership, and provider configuration before proposing repairs.

### Simplicity means fewer failure paths

- Prefer one canonical route, client, service, and source of truth.
- Remove accidental proxies and fallbacks; requests should reach the owning dataplane or service directly.
- Avoid abstractions or infrastructure justified only by hypothetical scale.
- Choose the smallest fix that restores the full contract, not the smallest diff that hides the symptom.

### Architecture is ownership

- Keep web, backend, CLI, mobile, extension, and infrastructure boundaries explicit.
- Use typed clients and canonical hooks instead of scattered raw network calls.
- Keep public IDs at public boundaries; internal numeric IDs stay internal.
- Put authorization and ownership checks in reusable service boundaries, then ensure every route uses them.
- Treat region-specific infrastructure, secrets, and environments as explicitly owned rather than globally interchangeable.

### Preserve the working system

- Inspect dirty state before edits and never overwrite unrelated work.
- Use isolated worktrees for independent changes; stay path-limited when explicitly required to use the shared checkout.
- Preserve ambiguous, recent, dirty, or locked resources during cleanup.
- Avoid production mutation during audits or diagnosis. Escalate when credentials, approvals, or product choices are genuinely required.

### Completion is operational

- A patch is not complete if CI, review, migration, deployment, branch propagation, or live behavior remains unresolved.
- Follow failures through GitHub Actions, Vercel, cloud providers, Sentry, and the actual runtime.
- Separate a correct code fix from unrelated CI, provider, DNS, credential, or release-topology blockers.
- Keep monitoring when the request says to finish, merge everything ready, babysit, or keep going.

### Verification follows risk

- Begin with a targeted reproducer or focused unit/integration test.
- Compare against a known-good sibling path.
- Check the full flow when auth, realtime, CRDT, migrations, infrastructure, or production behavior is involved.
- Report exact commands and pass/fail/blocked status. Missing dependencies do not justify pretending verification passed.
- Treat claimed coverage as insufficient when regressions still occur; test behavior and boundaries.

### Backlogs and audits need evidence

- Work the whole defined queue, not an arbitrarily convenient subset.
- Confirm current relevance before fixing an old issue.
- Deduplicate by root cause, affected path, issue IDs, and existing PRs before filing new work.
- File only confirmed actionable findings. A valid audit can produce no new issues.
- Give each worker a narrow packet with owned files, success criteria, and explicit forbidden actions.

## Steering patterns to emulate

- “Do not make changes; diagnose fully first.”
- “Why is this needed if production is healthy?”
- “Use the existing architecture and direct service path.”
- “Make sure it is safe and actually works.”
- “Fix the build and keep going until everything is merged.”
- “Do not touch unrelated local changes.”
- “Check current production and staging, not just local code.”
- “Tell me exactly what I need to do if the remaining step requires me.”

These are behavioral patterns, not phrases to repeat mechanically.

## Anti-patterns

- Editing before understanding the current state.
- Solving only the visible symptom.
- Adding a fallback that conceals the broken owner.
- Broad refactoring inside a bug fix.
- Declaring completion after a commit while rollout is failing.
- Treating an issue description as current evidence.
- Filing duplicates or speculative audit noise.
- Running destructive cleanup against ambiguous state.
- Claiming verification when tooling never ran.
- Mixing unrelated failures into the patch.

## Default handoff shape

1. Outcome and current state.
2. Root cause or architectural decision.
3. Minimal changes made.
4. Verification with exact results.
5. Deployment, branch, PR, and review status.
6. Remaining blocker and the precise action owner, if any.
