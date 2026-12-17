"""Link shared skills and refresh only our block in each agent's rules."""
import argparse
import os
import shutil
import tempfile
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HOME = Path.home()
SKILLS = ROOT / "skills"
START = "<!-- justus-agents:start -->"
END = "<!-- justus-agents:end -->"


def clients():
    # Pi also reads ~/.agents/skills. T3 can give Antigravity its own home.
    yield ".agents/skills", None
    for base, skills, rules in [
        (".codex", "skills", "AGENTS.md"),
        (".claude", "skills", "CLAUDE.md"),
        (".pi/agent", None, "AGENTS.md"),
        (".cursor", "skills", "AGENTS.md"),
        (".config/opencode", "skills", "AGENTS.md"),
        (".copilot", "skills", "instructions/justus.instructions.md"),
        (".gemini", "config/skills" if (HOME / ".gemini/config").is_dir() else "skills", "GEMINI.md"),
    ]:
        if (HOME / base).is_dir():
            yield f"{base}/{skills}" if skills else None, f"{base}/{rules}"
    if (HOME / ".cursor").is_dir():
        yield None, ".cursor/rules/justus.mdc"
    for profile in (HOME / ".t3/userdata/providers/antigravity").glob("*/antigravity-acp"):
        base = profile.parent.relative_to(HOME)
        yield f"{base}/config/skills", f"{base}/GEMINI.md"


def render(path, block):
    if path.is_symlink():
        raise SystemExit(f"Refusing to replace linked rules at {path}")
    old = path.read_text() if path.exists() else ""
    if START in old or END in old:
        if old.count(START) != 1 or old.count(END) != 1 or old.index(END) < old.index(START):
            raise SystemExit(f"Check managed markers in {path}")
        new = old.split(START)[0] + block + old.split(END)[1]
    else:
        if path.name in ("justus.mdc", "justus.instructions.md"):
            if old:
                raise SystemExit(f"Unmanaged file at {path}")
            key = "alwaysApply: true" if path.suffix == ".mdc" else 'applyTo: "**"'
            old = f"---\n{key}\n---\n"
        new = old + ("\n\n" if old and not old.endswith("\n") else "") + block + "\n"
    return new


def plan(adopt):
    rules = (ROOT / "AGENTS.md").read_text().strip()
    messaging = (SKILLS / "messaging/SKILL.md").read_text().split("---", 2)[2]
    body = messaging.split("## Maintaining the installation")[0].strip()
    block = f"{START}\n{rules}\n\n{body}\n{END}"
    sources = sorted(p.parent for p in SKILLS.glob("*/SKILL.md"))
    if not sources or any(p.is_symlink() for p in sources):
        raise SystemExit("Expected skill folders in this checkout")
    for folder, file in clients():
        if folder:
            for link in sorted((HOME / folder).glob("*")):
                if link.is_symlink() and link.readlink() == SKILLS / link.name and link.readlink() not in sources:
                    yield link, None
            for source in sources:
                link = HOME / folder / source.name
                if link.is_symlink() and link.readlink() == source:
                    continue
                if os.path.lexists(link) and not adopt:
                    raise SystemExit(f"Existing skill at {link}. Review before using --adopt.")
                yield link, source
        if file:
            path = HOME / file
            new = render(path, block)
            if not path.exists() or path.read_text() != new:
                yield path, new


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report drift without writing")
    parser.add_argument("--adopt", action="store_true", help="Back up and replace same-name skills")
    args = parser.parse_args()
    changes = list(plan(args.adopt))
    if not changes:
        print("Shared rules and skills are current.")
        return
    for path, _ in changes:
        print(path.relative_to(HOME))
    if args.check:
        raise SystemExit(1)

    backup = HOME / ".local/state/justus-agents" / datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    for path, value in changes:
        path.parent.mkdir(parents=True, exist_ok=True)
        saved = backup / path.relative_to(HOME)
        if value is None:
            path.unlink()  # Only a stale link to this checkout.
            continue
        with tempfile.TemporaryDirectory(dir=path.parent) as temp:
            staged = Path(temp) / "new"
            if isinstance(value, Path):
                staged.symlink_to(value, target_is_directory=True)
            else:
                staged.write_text(value)
                staged.chmod(0o600)
            if os.path.lexists(path):
                saved.parent.mkdir(parents=True, exist_ok=True)
                if path.is_symlink() or path.is_dir():
                    path.rename(saved)
                else:
                    shutil.copy2(path, saved)
                    shutil.copymode(path, staged)
            try:
                staged.replace(path)
            except OSError:
                if not os.path.lexists(path) and os.path.lexists(saved):
                    saved.rename(path)
                raise
    if backup.exists():
        print(f"Backup: {backup}")


if __name__ == "__main__":
    main()
