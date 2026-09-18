---
name: wyatt-worktree-cleanup
description: Conservatively clean stale Wyatt monorepo worktrees after checking ownership, ignored files, recency, and commit reachability with a read-only planner.
---

# Wyatt worktree cleanup

Run from `/Users/justuswork/Documents/Work/lumin-products/wyatt`. The repository is shared with other products and tasks. Cleanup is limited to registered disposable Codex worktrees, not branches, arbitrary directories, caches, or other repositories.

Run `python3 <this-skill>/scripts/plan_cleanup.py --repo <repository-root>` first. It outputs a JSON inventory and performs no deletion or pruning. Save the plan outside the repository in this automation's `artifacts/`. Report its start count. A failed prerequisite means preserve, not guess.

A removable worktree must satisfy every check:

- Under the local Codex worktree root; detached; unlocked; registered to this repository; not the main/current checkout or a symlink.
- No tracked, staged, untracked, OR ignored files requiring preservation. `.env.keys`, local env files and artifacts remain protected even when ordinary Git status calls them clean. No submodules.
- No unarchived owning Codex task or running process whose working directory is within it. Missing ownership/process inventory means preserve. Old file timestamps do not prove a task is finished.
- Directory, files, Git administrative state, HEAD and reflog all older than seven days; missing/ambiguous recency means preserve.
- HEAD is reachable from at least one existing `origin/main`, `origin/staging`, or `origin/production` ref. Clean detached work with unmerged local commits is protected, including janitor commits. Do not delete or rewrite refs to make this check pass.

For each planned candidate, rerun the planner immediately before removal and require that exact path and HEAD to remain eligible. Then use only `git worktree remove -- <path>` without `--force`. Never use `rm -rf`, reset, stash, git clean, or branch deletion. Any refusal or changed evidence preserves that worktree. Do not execute a saved plan blindly or remove all candidates in an unchecked shell loop.

Do not automatically prune missing registrations. A missing worktree can still carry the only HEAD/reflog reference to unmerged work; report it for review. Do not infer missing means disposable or clear a lock.

Re-inventory after removal. Distinguish removed directories from concurrent additions/removals; do not attribute every count change to this job. Save the per-path decisions in the artifact, and keep the final response concise: start/end counts, removed paths, preservation counts by reason, artifact link, and exact commands with pass/fail/blocked status. No removal is a valid result. Do not write personal memory.
