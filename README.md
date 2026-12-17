# Agents

My personal defaults for working across projects. [AGENTS.md](AGENTS.md) holds the shared rules. Repositories keep their own setup, architecture, testing and release instructions.

| Skill | When I use it |
| --- | --- |
| [messaging](skills/messaging/SKILL.md) | Every conversation. Lead with the answer and make the next decision easy. |
| [brand](skills/brand/SKILL.md) | Turn a visual identity into typography, colors, components and usable tokens. |
| [in-your-own-words](skills/in-your-own-words/SKILL.md) | Check that the agent understands the problem before starting. |
| [sharpen](skills/sharpen/SKILL.md) | Rewrite a prompt with expert methods and a way to verify the result. |
| [reframe](skills/reframe/SKILL.md) | Find precise terms for an idea and rewrite it with verified examples. |

The last three run on request. For example, use `$sharpen` in Codex, `/sharpen` in Claude Code or `/skill:sharpen` in Pi. They come from [Lauren Tan’s pstack](https://github.com/backnotprop/pstack/tree/6bece8d512647b86e9767a82d5ce79814c8fcd32/skills). Each includes its MIT license.

## Install

To share a single skill, copy its entire folder. To use my personal rules and all five skills, review the checkout and run these commands with Python 3.9 or later.

```sh
git clone https://github.com/jstEagle/Agents.git ~/.local/share/justus-agents
cd ~/.local/share/justus-agents
python3 sync.py --check
python3 sync.py
```

The check lists changes and exits with status 1 when anything needs updating. For existing skills with the same names, preview with `python3 sync.py --check --adopt`. Use `python3 sync.py --adopt` to back them up and replace them with links. Backups stay under `~/.local/state/justus-agents/`.

The installer links skills from this checkout into `~/.agents/skills` and detected client directories. It refreshes a marked block of rules and messaging guidance in each client’s personal instructions. It supports Codex, Claude Code, Pi, Cursor, OpenCode, Copilot, Gemini, Antigravity and T3 Antigravity profiles. Keep local additions outside the markers. Project files and unrelated skills stay untouched.

## Make a change

Edit the checkout, run `python3 sync.py`, review the diff and commit the change. Skill links follow local edits immediately. After pushing, update each other machine from its clean checkout.

```sh
cd ~/.local/share/justus-agents
git pull --ff-only
python3 sync.py
python3 sync.py --check
```

Run the same sync after adding an agent or reverting a commit. It removes obsolete links only when they point into this checkout. Start a fresh session if a client caches skills. Keep credentials, local paths and service configuration out of Git.
