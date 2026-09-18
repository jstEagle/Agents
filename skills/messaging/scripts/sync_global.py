#!/usr/bin/env python3
"""Refresh the messaging rules in Justus's installed local coding agents."""
from pathlib import Path
import json
import shutil
import datetime

home = Path.home()
source = Path(__file__).resolve().parents[1] / 'SKILL.md'
body = source.read_text().split('---', 2)[2].strip()
# Maintenance instructions are for skill editors, not ordinary conversations.
body = body.split('\n## Maintaining the installation')[0].rstrip()
start, end = '<!-- messaging:start -->', '<!-- messaging:end -->'
block = f'{start}\n{body}\n{end}'
backup = home / '.codex/skill-backups/messaging' / datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
changed = []

def write(path, text):
    previous = path.read_text() if path.exists() else None
    if previous == text:
        return
    if path.is_symlink():
        raise RuntimeError(f'Refusing to replace a symlink: {path}')
    if previous is not None:
        dst = backup / path.relative_to(home)
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, dst)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)
    changed.append(str(path))

def append(path):
    previous = path.read_text() if path.exists() else ''
    if start in previous:
        if previous.count(start) != 1 or previous.count(end) != 1:
            raise RuntimeError(f'Ambiguous managed section: {path}')
        before, rest = previous.split(start, 1)
        _, after = rest.split(end, 1)
        text = before + block + after
    else:
        text = previous + ('\n\n' if previous and not previous.endswith('\n\n') else '') + block + '\n'
    write(path, text)

# Full content in native rule files also works in restricted desktop sessions.
for rel in ['.claude/CLAUDE.md', '.cursor/AGENTS.md', '.gemini/GEMINI.md']:
    if (home / rel).parent.exists():
        append(home / rel)

# T3 gives Antigravity a separate GEMINI_HOME for each existing provider profile.
profiles = home / '.t3/userdata/providers/antigravity'
if profiles.exists():
    for profile in profiles.iterdir():
        if profile.is_dir() and (profile / 'antigravity-acp').is_dir():
            append(profile / 'GEMINI.md')

if (home / '.cursor').exists():
    write(home / '.cursor/rules/messaging.mdc', '---\ndescription: "Justus prefers brief, clear messages and digestible visuals"\nalwaysApply: true\n---\n\n' + body + '\n')

p = home / '.config/opencode/opencode.json'
if p.exists():
    data = json.loads(p.read_text())
    instructions = data.setdefault('instructions', [])
    if not isinstance(instructions, list):
        raise RuntimeError('OpenCode instructions must be a list')
    if str(source) not in instructions:
        instructions.append(str(source))
        write(p, json.dumps(data, indent=2) + '\n')

profile = home / 'Library/Application Support/Code/User'
if profile.exists():
    write(home / '.copilot/instructions/messaging.instructions.md', '---\ndescription: "Justus messaging preferences for all responses"\napplyTo: "**"\n---\n\n' + body + '\n')

for rel in ['.claude/skills', '.cursor/skills', '.config/opencode/skills']:
    folder = home / rel
    if folder.exists():
        link = folder / 'messaging'
        if not link.exists() and not link.is_symlink():
            link.symlink_to(source.parent, target_is_directory=True)
            changed.append(str(link))
        elif link.resolve() != source.parent:
            raise RuntimeError(f'Existing skill differs: {link}')

print(json.dumps({'updated': changed, 'backup': str(backup) if backup.exists() else None}, indent=2))
