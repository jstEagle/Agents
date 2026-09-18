---
name: commit
description: "Create a scoped Conventional Commit from the requested changes, or draft its message. Use when the user asks to commit; message-only requests do not authorize a git mutation."
---

# Commit

Inspect the working tree and staged diff to identify exactly what belongs in this commit. Preserve unrelated staged changes; stage explicit paths or hunks, not the whole checkout by habit. Do not include secrets, local environments, dependency directories, or unrelated generated files. Large binaries need explicit inclusion in the task.

Use `type(scope): subject`, with a short kebab-case scope, an imperative subject, and no trailing period. Keep the subject after the colon within 50 characters when practical without losing the meaning. Prefer the repository's enforced convention if it differs.

Common types: `feat`, `fix`, `refactor`, `perf`, `test`, `ci`, `docs`, `chore`, and `style`; use `security` where the project supports it. Describe the behavior or change, not “update code” or “address feedback.”

Examples:

```text
fix(auth): reject expired session tokens
feat(search): filter results by workspace
```

Add a body only when motivation, tradeoffs, or a migration need explanation. Use `!` and/or a `BREAKING CHANGE:` footer for actual incompatible contracts. Include closing issue trailers only when the change resolves that issue, and attribution only when supported by the facts.

For multiline messages, write a temporary message file and use `git commit -F <file>` to preserve literal text. Run required hooks and inspect failures rather than bypassing them. After committing, verify the SHA and committed diff, and check that unrelated work remains intact.

Report the commit and relevant verification. A commit request does not imply a push, PR, merge, or deployment. Consult [commit examples](references/commit_examples.md) only when a less common format needs clarification.
