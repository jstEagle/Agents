---
name: sentry-cli
description: "Inspect Sentry issues, events, replays, logs, and traces with the OAuth-backed sentry CLI. Use for Sentry observability requests, not the legacy sentry-cli upload/token workflow."
---

# Sentry CLI

Use installed `sentry`, which normally uses stored OAuth credentials. Check `command -v sentry` and `sentry auth whoami --json` when the connection is unknown. Discover organizations/projects only when needed to resolve the target. For missing auth, use the CLI's OAuth flow; do not request a token unless token-based automation is the task.

Pass an explicit `org/project` target to avoid monorepo auto-detection. `org/` means all projects in the organization, so use it only for that scope. The examples below use `lumin/wyatt`; replace it with the requested target.

```bash
sentry issue list lumin/wyatt --period 7d --query 'environment:production is:unresolved' --limit 100 --json
sentry issue view <issue-short-id> --json
sentry event list <issue-short-id> --period 7d --limit 10 --full --json
sentry replay list lumin/wyatt --period 7d --environment production --limit 20 --json
sentry log list lumin/wyatt --period 24h --json
sentry trace list lumin/wyatt --period 24h --json
sentry span list lumin/wyatt --period 24h --json
sentry explore lumin/wyatt --dataset errors -F title -F 'count()' --period 24h --json
```

`issue list` uses `--query` for environment filtering; replay and relevant Explore commands accept `--environment`. Use the installed subcommand help before assuming a flag or output shape. Request only needed fields, inspect pagination/limits, and do not describe a capped sample as a complete count.

For a finding, inspect a representative event and distinguish current impact from stale or noisy groups. Preserve issue IDs, permalinks, target, environment, and actual time window. Keep Sentry replays distinct from PostHog recordings. Report material query limits or cached results. Investigation alone does not authorize resolving issues, changing alert rules, or filing duplicate tickets.
