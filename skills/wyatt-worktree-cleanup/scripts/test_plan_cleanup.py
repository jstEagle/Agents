import importlib.util
import os
from pathlib import Path
import sqlite3
import subprocess
import tempfile
import time
import unittest

spec = importlib.util.spec_from_file_location('planner', Path(__file__).with_name('plan_cleanup.py'))
planner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(planner)


class PlannerSafety(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='wyatt-cleanup-test-')
        self.base = Path(self.tmp.name).resolve()
        self.repo = self.base / 'repo'
        self.root = self.base / 'worktrees'
        self.wt = self.root / 'old' / 'products'
        self.repo.mkdir()
        self.root.mkdir()
        self.env = {**os.environ, 'GIT_AUTHOR_DATE': '2020-01-01T00:00:00Z',
                    'GIT_COMMITTER_DATE': '2020-01-01T00:00:00Z'}
        self.g(self.repo, 'init', '-q')
        self.g(self.repo, 'config', 'user.email', 'fixture@example.invalid')
        self.g(self.repo, 'config', 'user.name', 'Fixture')
        (self.repo / 'code.txt').write_text('original\n')
        (self.repo / '.gitignore').write_text('.env.keys\n')
        self.g(self.repo, 'add', '.')
        self.g(self.repo, 'commit', '-qm', 'base')
        self.g(self.repo, 'update-ref', 'refs/remotes/origin/main', 'HEAD')
        self.g(self.repo, 'worktree', 'add', '--detach', str(self.wt), 'HEAD')
        self.age()

    def tearDown(self):
        self.tmp.cleanup()

    def g(self, where, *args):
        return subprocess.check_output(['git', '-C', str(where), *args], env=self.env,
                                       stderr=subprocess.DEVNULL, text=True).strip()

    def age(self):
        admin = Path(self.g(self.wt, 'rev-parse', '--absolute-git-dir'))
        for base in (self.wt, admin):
            for folder, dirs, files in os.walk(base):
                for p in [Path(folder)] + [Path(folder) / n for n in dirs + files]:
                    os.utime(p, (1577836800, 1577836800))

    def check(self, owners=(), processes=()):
        entry = next(x for x in planner.inventory(self.repo) if x['worktree'] == str(self.wt))
        return planner.decision(self.repo, entry, self.root, owners, processes,
                                time.time() - 7 * 86400, self.repo)

    def test_stale_clean_unowned_reachable_candidate_and_no_mutation(self):
        before = self.g(self.repo, 'worktree', 'list', '--porcelain')
        self.assertTrue(self.check()['eligible'])
        self.assertEqual(before, self.g(self.repo, 'worktree', 'list', '--porcelain'))
        self.assertTrue(self.wt.is_dir())

    def test_ignored_secret_is_protected(self):
        (self.wt / '.env.keys').write_text('fixture-not-a-secret')
        self.age()
        self.assertEqual(self.check()['reason'], 'tracked-untracked-or-ignored-content')

    def test_dirty_and_untracked_are_protected(self):
        (self.wt / 'code.txt').write_text('changed')
        self.assertFalse(self.check()['eligible'])
        self.g(self.wt, 'checkout', '--', 'code.txt')
        (self.wt / 'untracked.txt').write_text('work')
        self.assertFalse(self.check()['eligible'])

    def test_unmerged_detached_commit_is_protected(self):
        (self.wt / 'code.txt').write_text('local-only')
        self.g(self.wt, 'add', 'code.txt')
        self.g(self.wt, 'commit', '-qm', 'unmerged')
        self.age()
        self.assertEqual(self.check()['reason'], 'head-not-on-release-ref')

    def test_task_ownership_and_processes_are_protected(self):
        self.assertEqual(self.check(owners=[str(self.wt / 'wyatt')])['reason'], 'unarchived-owning-task')
        self.assertEqual(self.check(processes=[str(self.wt)])['reason'], 'active-process')

    def test_missing_ownership_inventory_is_protected(self):
        self.assertFalse(self.check(owners=None)['eligible'])
        self.assertFalse(self.check(processes=None)['eligible'])

    def test_recent_file_and_recheck_are_protected(self):
        self.assertTrue(self.check()['eligible'])
        os.utime(self.wt / 'code.txt', None)
        self.assertEqual(self.check()['reason'], 'activity-within-seven-days')

    def test_locked_or_branch_attached_is_protected(self):
        self.g(self.repo, 'worktree', 'lock', str(self.wt))
        self.assertEqual(self.check()['reason'], 'locked-or-branch-attached')
        self.g(self.repo, 'worktree', 'unlock', str(self.wt))
        self.g(self.wt, 'checkout', '-b', 'named')
        self.age()
        self.assertEqual(self.check()['reason'], 'locked-or-branch-attached')

    def test_missing_registration_is_not_pruned(self):
        moved = self.wt.with_name('moved')
        self.wt.rename(moved)
        self.assertEqual(self.check()['reason'], 'missing-registration-preserve-head-and-reflog')
        self.assertIn(str(self.wt), self.g(self.repo, 'worktree', 'list', '--porcelain'))

    def test_owner_database_only_loads_unarchived_tasks(self):
        db = self.base / 'threads.sqlite'
        with sqlite3.connect(db) as c:
            c.execute('create table threads(cwd text, archived integer)')
            c.executemany('insert into threads values (?,?)', [('active', 0), ('old', 1)])
        self.assertEqual(planner.owners(db), ['active'])


if __name__ == '__main__':
    unittest.main()
