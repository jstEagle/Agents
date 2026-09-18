---
name: wyatt-code-janitor
description: Run Wyatt's conservative automated code cleanup in an isolated checkout, avoiding repeated work and preserving a reviewable local-only commit.
---

# Wyatt code janitor

Make only small, behavior-preserving mechanical corrections in the automation's isolated worktree. Read Wyatt's canonical `.ai/agent-guide.md` and relevant OpenSpec capability. This workflow's local-only instruction overrides the usual push/release workflow. Never push, sync release branches, create PRs, install/link dependencies, start servers, or change another checkout.

## Decide whether work is needed

Confirm the actual Git root, clean index/worktree (including untracked files), and isolated location. If not isolated or not clean, stop without editing. Inspect available web binaries and the Go toolchain from `go.mod`; do not hardcode a historical Go version.

Read this automation's `state.json` if present, and use its previous run history on first migration. Compare the Wyatt tree object, relevant tool/config files, and tool availability. If those are unchanged and the previous scan completed, return the previous disposition without subagents or test runs. Revisit an unresolved candidate when its source, verification prerequisites, or prior patch disposition changes. Check whether an existing local cleanup commit already contains each candidate before scanning broadly or editing.

On a changed source, inspect changed Wyatt paths first. Select a small related set of corrections. Formatting and truly redundant imports are suitable. Changing query flags, routing, authz, SQL, error handling, file placement/renames, or API shapes requires behavioral judgment and belongs outside unattended janitorial cleanup. Do not manufacture work from broad convention searches. A no-op is success.

Sequential inspection is the default. If a broad scan is explicitly delegated, explorers only read source and return candidates; the parent alone edits and executes tests. Tests with setup are not read-only merely because a worker is called an explorer.

## Verify before retaining a patch

Use focused before/after checks. Missing `web/node_modules/.bin/tsc` or `eslint` is a preflight blocker; do not repeatedly run commands known to be absent. Do not retain a TypeScript change requiring a check that cannot run. Go formatting can be verified with `gofmt -l` and a diff review; other changes need appropriate available checks.

`go test -run '^$'` runs initialization and `TestMain`, so never call it compile-only. Use `go test -c -o <temporary-file> <one-package>` for compilation. Execute targeted tests only when their setup is understood and their database is isolated; do not run competing test setup. Use temp output outside the checkout. Avoid full repository test/vet sweeps for an unchanged source or small formatter fix.

Review the final diff against the clean starting tree, run `git diff --check`, and stage only named Wyatt paths. Recheck the index and stop if unrelated work appeared. Create exactly one local commit when safe verified changes remain; never an empty commit. Suggested subject: `chore(wyatt): automated local code cleanup`. State the scope and verification in the body and say it is local-only pending review.

Before ending, create a Git bundle outside the disposable worktree under this automation's `artifacts/` directory. Include HEAD, run `git bundle verify`, and report both commit SHA and bundle path so cleanup cannot strand the only copy. Do not create a feature branch or rely on a detached SHA alone. If preservation fails, keep the worktree and report that failure.

Write a compact `state.json` with scanned source/tool fingerprints, candidate dispositions, verification, retained commit/bundle, and pending blockers. Update only completed scans; never record a blocked scan as complete. Do not edit personal memory. Final output: changed or no-op, exact checks/results, and reviewable commit/bundle when present. Do not file generic follow-up tickets for every excluded pattern.
