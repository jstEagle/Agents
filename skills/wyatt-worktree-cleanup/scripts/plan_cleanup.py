#!/usr/bin/env python3
"""Read-only Git worktree removal planner. Never removes or prunes anything."""
import argparse
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import time


def run(args, allowed=(0,)):
    result = subprocess.run(args, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                            text=True, timeout=45, env={**os.environ, 'GIT_OPTIONAL_LOCKS': '0'})
    if result.returncode not in allowed:
        raise RuntimeError('Command failed: ' + ' '.join(args[:4]))
    return result


def git(repo, *args):
    return run(['git', '-C', str(repo), *args]).stdout


def within(path, parent):
    try:
        Path(path).resolve().relative_to(Path(parent).resolve())
        return True
    except (ValueError, OSError):
        return False


def inventory(repo):
    records, item = [], {}
    for field in git(repo, 'worktree', 'list', '--porcelain', '-z').split('\0'):
        if not field:
            if item:
                records.append(item)
                item = {}
            continue
        key, _, value = field.partition(' ')
        item[key] = value
    if item:
        records.append(item)
    return records


def owners(db):
    with sqlite3.connect('file:' + str(db) + '?mode=ro', uri=True) as conn:
        return [r[0] for r in conn.execute('SELECT cwd FROM threads WHERE archived=0') if r[0]]


def process_cwds():
    result = run(['lsof', '-a', '-u', str(os.getuid()), '-d', 'cwd', '-Fn'], allowed=(0, 1))
    # An empty result is not trustworthy inventory on a running workstation.
    paths = [line[1:] for line in result.stdout.splitlines() if line.startswith('n/')]
    if not paths or result.stderr.strip():
        raise RuntimeError('Process cwd inventory unavailable or incomplete')
    return paths


def decision(repo, entry, root, owner_paths, process_paths, cutoff, current):
    path = Path(entry['worktree'])
    result = {'path': str(path), 'head': entry.get('HEAD'), 'eligible': False}

    def preserve(reason):
        result['reason'] = reason
        return result

    if path.resolve() == Path(repo).resolve() or within(current, path):
        return preserve('main-or-current-checkout')
    if not within(path, root) or path.is_symlink():
        return preserve('outside-disposable-root-or-symlink')
    if 'locked' in entry or 'branch' in entry or 'detached' not in entry:
        return preserve('locked-or-branch-attached')
    if not path.is_dir():
        return preserve('missing-registration-preserve-head-and-reflog')
    if owner_paths is None or process_paths is None:
        return preserve('ownership-or-process-inventory-unavailable')
    if any(within(p, path) for p in owner_paths):
        return preserve('unarchived-owning-task')
    if any(within(p, path) for p in process_paths):
        return preserve('active-process')
    try:
        if git(path, 'rev-parse', '--show-toplevel').strip() != str(path):
            return preserve('unexpected-git-root')
        common = Path(git(path, 'rev-parse', '--path-format=absolute', '--git-common-dir').strip()).resolve()
        expected = Path(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').strip()).resolve()
        if common != expected:
            return preserve('different-repository')
        if (path / '.gitmodules').exists():
            return preserve('submodules')
        if git(path, 'status', '--porcelain=v1', '-z', '--untracked-files=all', '--ignored=matching'):
            return preserve('tracked-untracked-or-ignored-content')
        if git(path, 'rev-parse', 'HEAD').strip() != entry.get('HEAD'):
            return preserve('head-changed-during-inspection')
        reachable = []
        for ref in ('refs/remotes/origin/main', 'refs/remotes/origin/staging', 'refs/remotes/origin/production'):
            exists = run(['git', '-C', str(repo), 'show-ref', '--verify', '--quiet', ref], allowed=(0, 1))
            if exists.returncode == 0:
                ancestor = run(['git', '-C', str(repo), 'merge-base', '--is-ancestor', entry['HEAD'], ref], allowed=(0, 1))
                if ancestor.returncode == 0:
                    reachable.append(ref)
        if not reachable:
            return preserve('head-not-on-release-ref')
        admin = Path(git(path, 'rev-parse', '--absolute-git-dir').strip())
        reflog = git(path, 'reflog', 'show', '--format=%gD', '--date=raw', 'HEAD').splitlines()
        if not reflog:
            return preserve('missing-reflog-recency')
        activity = [path.stat().st_mtime, (path / '.git').stat().st_mtime,
                    int(git(path, 'show', '-s', '--format=%ct', 'HEAD').strip())]
        for value in reflog:
            activity.append(int(value.split('@{', 1)[1].split(' ', 1)[0]))
        def fail_walk(error):
            raise error
        for base in (path, admin):
            for folder, dirs, files in os.walk(base, followlinks=False, onerror=fail_walk):
                activity.append(Path(folder).lstat().st_mtime)
                for name in dirs + files:
                    activity.append((Path(folder) / name).lstat().st_mtime)
                if max(activity) >= cutoff:
                    return preserve('activity-within-seven-days')
        if max(activity) >= cutoff:
            return preserve('activity-within-seven-days')
        result.update(eligible=True, reason='stale-clean-unowned-and-reachable',
                      reachable_from=reachable, latest_activity=max(activity))
        return result
    except (OSError, ValueError, RuntimeError, subprocess.TimeoutExpired, IndexError):
        return preserve('inspection-failed-preserve')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', required=True)
    parser.add_argument('--codex-root', default=str(Path.home() / '.codex/worktrees'))
    parser.add_argument('--thread-db', default=str(Path.home() / '.codex/state_5.sqlite'))
    args = parser.parse_args()
    repo = Path(git(args.repo, 'rev-parse', '--show-toplevel').strip())
    rows = inventory(repo)
    blockers = []
    try:
        owner_paths = owners(args.thread_db)
    except (sqlite3.Error, OSError):
        owner_paths = None
        blockers.append('Cannot read owning Codex tasks; all candidates protected')
    try:
        process_paths = process_cwds()
    except (OSError, RuntimeError, subprocess.TimeoutExpired):
        process_paths = None
        blockers.append('Cannot inventory process working directories; all candidates protected')
    now = time.time()
    decisions = [decision(repo, row, args.codex_root, owner_paths, process_paths,
                          now - 7 * 86400, Path.cwd()) for row in rows]
    print(json.dumps({'mode': 'read-only-plan', 'created_at': now, 'repository': str(repo),
                      'starting_count': len(rows), 'blockers': blockers, 'worktrees': decisions}, indent=2))


if __name__ == '__main__':
    main()
