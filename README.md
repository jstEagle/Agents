# Agents

My personal and locally maintained agent skills for Codex, Claude Code, and other harnesses.

## Included skills

This repository contains **13 skills**. The table below lists only skills present in `skills/`.

| Skill | Purpose |
| --- | --- |
| [babysit](skills/babysit/SKILL.md) | Monitor PR reviews and handle justified feedback. |
| [brand](skills/brand/SKILL.md) | Define visual identity, typography, color, and design tokens. |
| [design-taste](skills/design-taste/SKILL.md) | Guide UI and motion design. |
| [domain-search](skills/domain-search/SKILL.md) | Check and rank domain availability and registrar prices. |
| [find-ad-angles](skills/find-ad-angles/SKILL.md) | Research and compare distinct reasons to buy. |
| [linkedin-posts](skills/linkedin-posts/SKILL.md) | Write LinkedIn posts and create supporting illustrations. |
| [messaging](skills/messaging/SKILL.md) | Keep agent replies brief, clear, and casual. |
| [prd](skills/prd/SKILL.md) | Create implementation-ready JSON PRDs for Ralph. |
| [think-like-marc](skills/think-like-marc/SKILL.md) | Apply a source-backed Marc Andreessen analytical lens. |
| [think-like-rory](skills/think-like-rory/SKILL.md) | Apply a Rory Sutherland-inspired behavioral lens. |
| [write-ads](skills/write-ads/SKILL.md) | Write and refine complete ad copy and video scripts. |
| [write-hooks](skills/write-hooks/SKILL.md) | Write and compare opening hooks and headlines. |
| [write-like-justus](skills/write-like-justus/SKILL.md) | Write in Justus’s voice across messages and documents. |

## Structure and use

Each skill lives in `skills/<skill-name>/SKILL.md`. Supporting references, scripts, agent metadata, and reusable assets stay alongside it. Copy or link the entire skill folder into your harness’s skill directory so those references remain available.

This is a selected collection of locally maintained skills, not a mirror of every local installation. Only the skills listed above belong in future repository syncs unless explicitly requested. The existing `design-taste` skill was retained because it has no current local counterpart. This collection includes personal adaptations of existing skills; it is not a claim of original authorship for every file.

Plugin packages, built-in system skills, third-party browser and Railway packages, Clerk skills, and skill-discovery tools are outside this collection. Local installations remain separate copies; syncing this repository does not rewrite harness settings or install tools, dependencies, or credentials.

## Dependencies and known gaps

Some workflows need the named service, CLI, plugin, repository, or authorized account. Machine-specific paths in the original instructions may need adjusting on another computer. Source instructions are preserved rather than rewritten during a sync.

- `design-taste` references `references/motion.md` and `references/workflow.md`, which were already missing from its source. They have not been invented or recreated.
- `messaging/scripts/sync_global.py` is an optional local installer that changes managed instruction sections in several harnesses. Review it before running it; copying the skill does not run it.

Dependencies, browser profiles, caches, environment files, credentials, and font binaries do not belong in a skill sync.
