# Agents

My personal and locally maintained agent skills for Codex, Claude Code, and other harnesses.

## Included skills

This repository contains **36 skills**. The table below lists only skills present in `skills/`.

| Skill | Purpose |
| --- | --- |
| [Scexplain](skills/Scexplain/SKILL.md) | Explain Wyatt architecture from specs and current code. |
| [address-comments](skills/address-comments/SKILL.md) | Verify and resolve GitHub PR review feedback. |
| [babysit](skills/babysit/SKILL.md) | Monitor PR reviews and handle justified feedback. |
| [blacksmith-testbox](skills/blacksmith-testbox/SKILL.md) | Run checks in CI-backed Blacksmith Testboxes. |
| [brand](skills/brand/SKILL.md) | Define visual identity, typography, color, and design tokens. |
| [commit](skills/commit/SKILL.md) | Create scoped Conventional Commits. |
| [design-taste](skills/design-taste/SKILL.md) | Guide UI and motion design. |
| [direct-ad-creative](skills/direct-ad-creative/SKILL.md) | Turn ad angles into visual and audio treatments. |
| [domain-search](skills/domain-search/SKILL.md) | Check and rank domain availability and registrar prices. |
| [engineer-with-justus](skills/engineer-with-justus/SKILL.md) | Apply Justus’s engineering and delivery preferences. |
| [find-ad-angles](skills/find-ad-angles/SKILL.md) | Research and compare distinct reasons to buy. |
| [fix-bug-worker](skills/fix-bug-worker/SKILL.md) | Complete a bounded Wyatt bug-fix assignment. |
| [fix-bugs](skills/fix-bugs/SKILL.md) | Triage and work through the Wyatt Fix Bugs view. |
| [frontend-design](skills/frontend-design/SKILL.md) | Build polished interfaces that fit the product. |
| [improve-seo](skills/improve-seo/SKILL.md) | Improve search visibility and AI discoverability. |
| [linkedin-high-value-connections](skills/linkedin-high-value-connections/SKILL.md) | Research LinkedIn connections and send authorized invitations. |
| [linkedin-posts](skills/linkedin-posts/SKILL.md) | Write LinkedIn posts and create supporting illustrations. |
| [messaging](skills/messaging/SKILL.md) | Keep agent replies brief, clear, and casual. |
| [palmier-creator-style](skills/palmier-creator-style/SKILL.md) | Edit footage in Justus’s documentary creator style. |
| [palmier-podcast-active-speaker](skills/palmier-podcast-active-speaker/SKILL.md) | Correct podcast speaker-camera mismatches. |
| [palmier-podcast-audit-pass](skills/palmier-podcast-audit-pass/SKILL.md) | Audit podcast camera choices, sync, audio, and cuts. |
| [palmier-podcast-sync-hygiene](skills/palmier-podcast-sync-hygiene/SKILL.md) | Repair podcast timing, framing, and linked audio. |
| [palmier-ugc-editing](skills/palmier-ugc-editing/SKILL.md) | Edit UGC footage, captions, and exports. |
| [prd](skills/prd/SKILL.md) | Create implementation-ready JSON PRDs for Ralph. |
| [quiz-me](skills/quiz-me/SKILL.md) | Develop an idea into a plan through guided questions. |
| [rocky](skills/rocky/SKILL.md) | Use a compact voice inspired by Rocky from Project Hail Mary. |
| [sentry-cli](skills/sentry-cli/SKILL.md) | Inspect Sentry issues, events, logs, and traces. |
| [think-like-marc](skills/think-like-marc/SKILL.md) | Apply a source-backed Marc Andreessen analytical lens. |
| [think-like-rory](skills/think-like-rory/SKILL.md) | Apply a Rory Sutherland-inspired behavioral lens. |
| [write-ads](skills/write-ads/SKILL.md) | Write and refine complete ad copy and video scripts. |
| [write-hooks](skills/write-hooks/SKILL.md) | Write and compare opening hooks and headlines. |
| [write-like-justus](skills/write-like-justus/SKILL.md) | Write in Justus’s voice across messages and documents. |
| [wyatt-ad-creatives](skills/wyatt-ad-creatives/SKILL.md) | Produce Wyatt campaign creatives with local renderers. |
| [wyatt-code-janitor](skills/wyatt-code-janitor/SKILL.md) | Perform conservative, local-only Wyatt code cleanup. |
| [wyatt-feedback-triage](skills/wyatt-feedback-triage/SKILL.md) | Turn production signals and tester feedback into deduplicated defects. |
| [wyatt-worktree-cleanup](skills/wyatt-worktree-cleanup/SKILL.md) | Plan and verify conservative Wyatt worktree cleanup. |

## Structure and use

Each skill lives in `skills/<skill-name>/SKILL.md`. Supporting references, scripts, agent metadata, and reusable assets stay alongside it. Copy or link the entire skill folder into your harness’s skill directory so those references remain available.

The September 18, 2026 sync copied 35 locally maintained skills from `~/.codex/skills/`. The existing `design-taste` skill was retained because it has no current local counterpart. This collection includes personal adaptations of existing skills; it is not a claim of original authorship for every file.

Plugin packages, built-in system skills, third-party browser and Railway packages, Clerk skills, and skill-discovery tools are outside this collection. Local installations remain separate copies; syncing this repository does not rewrite harness settings or install tools, dependencies, or credentials.

## Dependencies and known gaps

Some workflows need the named service, CLI, plugin, repository, or authorized account. Machine-specific paths in the original instructions may need adjusting on another computer. Source instructions are preserved rather than rewritten during a sync.

- `design-taste` references `references/motion.md` and `references/workflow.md`, which were already missing from its source. They have not been invented or recreated.
- `wyatt-ad-creatives` requires `ABCGaisyr-Light.woff2` and `Inter-Latin.woff2` in its `assets/` directory. Font binaries are excluded from this public repository; supply properly licensed local copies before rendering. Install the dependencies declared in that skill’s `package.json` as well.
- `messaging/scripts/sync_global.py` is an optional local installer that changes managed instruction sections in several harnesses. Review it before running it; copying the skill does not run it.

Dependencies, browser profiles, caches, environment files, credentials, and font binaries do not belong in a skill sync.
