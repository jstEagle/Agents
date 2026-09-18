---
name: blacksmith-testbox
description: "Run repository checks in Blacksmith Testboxes using CI-backed Linux environments. Use for requested Testbox runs, CI-parity verification, or reproduction of Blacksmith workflow failures."
---

# Blacksmith Testbox

Use `blacksmith` to verify the relevant changes in the repository's CI environment. Match the workflow, job, services, and commands to the behavior being checked.

Check `blacksmith --version` and `blacksmith auth status` when availability is unknown. If needed, start `blacksmith auth login` and report the user action required. Prefer an existing Testbox workflow. Run interactive `blacksmith testbox init` only when configuring Testboxes is in scope; it can create a workflow and repository skill.

## Run and reuse

Warm up when the task actually needs remote verification:

```bash
blacksmith testbox warmup .github/workflows/blacksmith-testbox.yml --job <job> --idle-timeout 30
blacksmith testbox status --id <tbx_id> --wait
blacksmith testbox run --id <tbx_id> "<repository verification command>"
```

Capture the returned ID and reuse it. `run` syncs local files before executing and returns the remote command's exit code. Run from the intended worktree; confirm what is being synced, particularly in a dirty checkout. Use `--ref` when the workflow must dispatch at an explicit ref and `--debug` to investigate sync failures.

For Wyatt, relevant parity cases include Postgres/ClickHouse-backed tests, Linux-specific behavior, and failures in `wyatt-ci.yml` or `wyatt-data-plane.yml`. Derive commands from the current workflow. Typical backend checks are `go vet ./...`, `go test -count=1 -p 1 ./...`, and builds of `./cmd/server` and `./cmd/migrate`; frontend checks use the repository's package manager and Vitest configuration.

Local focused checks can precede Testbox runs. Where Wyatt PR readiness requires Testbox parity, local success does not replace it. Report the exact CLI, auth, workflow, service, or check blocker when parity cannot be established.

Stop only the box owned by this task using `blacksmith testbox stop --id <tbx_id>`. Report the tested worktree/commit, box and job, commands, outcomes, and any difference from CI. A Testbox pass does not establish hosted CI or deployment success.
