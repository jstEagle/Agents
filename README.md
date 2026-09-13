# Agents

My shared agent skills and instructions for Codex, Claude Code, and other harnesses.

## Structure

```text
README.md
skills/
  brand/
  design-taste/
  frontend-design/
  think-like-marc/
  write-like-justus/
```

Each skill lives under `skills/<skill-name>/SKILL.md`, with any supporting files alongside it.

## Included skills

| Skill | Purpose |
| --- | --- |
| [brand](skills/brand/SKILL.md) | Visual identity, typography, color, and design tokens. |
| [design-taste](skills/design-taste/SKILL.md) | UI and motion design direction. |
| [frontend-design](skills/frontend-design/SKILL.md) | Build polished frontend interfaces. |
| [think-like-marc](skills/think-like-marc/SKILL.md) | Apply a Marc Andreessen analytical lens when requested. |
| [write-like-justus](skills/write-like-justus/SKILL.md) | Draft outbound messages in Justus's voice for the audience and medium. |

The first four were moved from `~/.codex/skills/` with their existing files unchanged. Their original paths on this machine are symlinks to this checkout, so the repository holds the source files. Moving this checkout requires updating those links. Other machines and harnesses need their own copies or links.

`write-like-justus` was imported unchanged from `grok-bot-skills-pack.tar.gz`, attached to the September 5, 2026 email "Grok Bot skills pack (Write like Justus, Unslop, etc.)". The archive has a later decompression error; the complete 5,679-byte `write-like-justus/SKILL.md` was recovered before that error. The archive as a whole could not be integrity-verified. Its frontmatter retains the original display name, `Write like Justus`.

Known source gaps: `design-taste` references `references/motion.md` and `references/workflow.md`, which were absent from its original folder. `write-like-justus` cites `references/style-profile.md`, which was not included alongside it in the archive. These references have not been recreated.

## Available skills

Initial snapshot: **2026-09-13 — 111 distinct skills exposed in the Codex session when this repository was created.** `write-like-justus` was subsequently imported from email and is additional to this inventory. Recommended but uninstalled plugins are excluded. Plugin dependencies and tool access are harness-specific; copying a skill does not install its tools.

### Locally installed standalone skills

Original source: `~/.codex/skills/`. Four are now maintained in this repository, as listed above; the others remain separate local installations.

| Skill | Purpose |
| --- | --- |
| `brand` | Visual identity, typography, color, and design tokens. |
| `create-project` | Create a local project, GitHub repository, and Codex project entry. |
| `design-taste` | UI and motion design direction. |
| `frontend-design` | Build polished frontend interfaces. |
| `quiz-me` | Develop an idea into a plan through guided questions. |
| `think-like-marc` | Apply a Marc Andreessen analytical lens when requested. |
| `use-railway` | Manage Railway projects, infrastructure, and deployments. |

`use-railway` is also exposed from `~/.agents/skills/`; it is counted once. These are existing local installations, not a claim that all were authored here.

### Built-in and plugin skills

Names below retain the session's plugin prefixes. Built-ins come from `~/.codex/skills/.system/`; plugin skills come from the installed plugin packages.

#### Codex built-ins

- `imagegen`
- `openai-docs`
- `plugin-creator`
- `skill-creator`
- `skill-installer`

#### Visualization

- `build-web-data-visualization:data-visualization`

#### Inline visualization

- `visualize:visualize`

#### Cloudflare

- `cloudflare:agents-sdk`
- `cloudflare:building-ai-agent-on-cloudflare`
- `cloudflare:building-mcp-server-on-cloudflare`
- `cloudflare:cloudflare`
- `cloudflare:durable-objects`
- `cloudflare:sandbox-sdk`
- `cloudflare:web-perf`
- `cloudflare:workers-best-practices`
- `cloudflare:wrangler`

#### Security

- `codex-security:assess-patch-risk`
- `codex-security:attack-path-analysis`
- `codex-security:deep-security-scan`
- `codex-security:define-security-policy`
- `codex-security:finding-discovery`
- `codex-security:fix-finding`
- `codex-security:propose-security-hardening`
- `codex-security:security-diff-scan`
- `codex-security:security-scan`
- `codex-security:threat-model`
- `codex-security:track-findings`
- `codex-security:triage-finding`
- `codex-security:validation`
- `codex-security:verify-fix`
- `codex-security:vulnerability-writeup`

#### Deep research

- `deep-research-work:deep-research`

#### Google Drive

- `google-drive:google-docs`
- `google-drive:google-drive`
- `google-drive:google-drive-comments`
- `google-drive:google-sheets`
- `google-drive:google-slides`

#### Plugin management

- `plugin-management:plugin-management`

#### PostHog

- `posthog:posthog`

#### Sites

- `sites:sites-building`
- `sites:sites-hosting`
- `sites:sites-preview-troubleshooting`

#### Supabase

- `supabase:supabase`
- `supabase:supabase-postgres-best-practices`

#### Vercel

- `vercel:agent-browser`
- `vercel:agent-browser-verify`
- `vercel:ai-elements`
- `vercel:ai-gateway`
- `vercel:ai-generation-persistence`
- `vercel:ai-sdk`
- `vercel:auth`
- `vercel:bootstrap`
- `vercel:cdn-caching`
- `vercel:chat-sdk`
- `vercel:cms`
- `vercel:cron-jobs`
- `vercel:deployments-cicd`
- `vercel:email`
- `vercel:env-vars`
- `vercel:eve`
- `vercel:geist`
- `vercel:geistdocs`
- `vercel:investigation-mode`
- `vercel:json-render`
- `vercel:knowledge-update`
- `vercel:marketplace`
- `vercel:micro`
- `vercel:microfrontends`
- `vercel:ncc`
- `vercel:next-cache-components`
- `vercel:next-forge`
- `vercel:next-upgrade`
- `vercel:nextjs`
- `vercel:observability`
- `vercel:payments`
- `vercel:react-best-practices`
- `vercel:routing-middleware`
- `vercel:runtime-cache`
- `vercel:satori`
- `vercel:shadcn`
- `vercel:sign-in-with-vercel`
- `vercel:swr`
- `vercel:turbopack`
- `vercel:turborepo`
- `vercel:v0-dev`
- `vercel:vercel-agent`
- `vercel:vercel-api`
- `vercel:vercel-cli`
- `vercel:vercel-connect`
- `vercel:vercel-firewall`
- `vercel:vercel-flags`
- `vercel:vercel-functions`
- `vercel:vercel-queues`
- `vercel:vercel-sandbox`
- `vercel:vercel-services`
- `vercel:vercel-storage`
- `vercel:verification`
- `vercel:workflow`

#### Documents

- `documents:documents`

#### PDF

- `pdf:pdf`

#### Presentations

- `presentations:Presentations`

#### Spreadsheets

- `spreadsheets:excel-live-control`
- `spreadsheets:Spreadsheets`

#### Templates

- `template-creator:template-creator`

## Other configuration to add when useful

| File or folder | What to keep there |
| --- | --- |
| `AGENTS.md` | Shared working preferences: configuration conventions, communication, verification, Git workflow, and delegation. |
| `harnesses/codex/AGENTS.md` | Codex-specific instructions intended for the user-level instructions file. |
| `harnesses/claude/CLAUDE.md` | Claude Code-specific instructions intended for its user-level instructions file. |
| `harnesses/<name>/` | Other harness instructions and non-secret settings, such as Cursor rules. |
| `models/<model-name>.md` | Optional prompting notes for individual models, separate from harness instructions; these require explicit loading. |
| `config/` | Non-secret model defaults, reasoning settings, tool/MCP definitions, permissions, and plugin selections. |
| `hooks/` | Optional formatting, linting, or task-completion hooks. |
| `agents/` | Optional reusable reviewer, researcher, or implementation agent definitions. |
| `templates/` | Starter project instructions, review checklists, and task prompts. |

The paths above are suggestions, not files created by this setup.

Keep non-secret configuration in configuration files. Only secrets, credentials, tokens, and API keys belong in environment variables or secret stores. Store the names of required secrets here, never their values.

The current global Codex instructions already contain two useful starting policies: non-secret configuration belongs in files, and substantive work during realtime voice sessions is delegated to keep the conversation responsive.

Codex loads global instructions from `~/.codex/AGENTS.md` by default, with project instructions in repository `AGENTS.md` files. See the [official Codex instructions documentation](https://developers.openai.com/codex/guides/agents-md).

Claude Code uses `~/.claude/CLAUDE.md` for user instructions and `CLAUDE.md` for project instructions. A project `CLAUDE.md` can import shared instructions with `@AGENTS.md`. See the [official Claude Code memory documentation](https://code.claude.com/docs/en/memory).
