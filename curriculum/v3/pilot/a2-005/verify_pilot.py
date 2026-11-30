"""Author checks only: disposable local Git repositories, not GitHub/device proof."""
from pathlib import Path
import os
import subprocess
import tempfile

count = 0

def check(name, ok):
    global count
    assert ok, name
    count += 1
    print('PASS', name)

with tempfile.TemporaryDirectory(prefix='btd-a2-005-') as tmp:
    base = Path(tmp)
    env = {**os.environ, 'GIT_CONFIG_NOSYSTEM': '1', 'GIT_CONFIG_GLOBAL': os.devnull, 'GIT_TERMINAL_PROMPT': '0'}
    for key in ('GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_CONFIG_COUNT', 'GIT_CONFIG_PARAMETERS'):
        env.pop(key, None)
    def git(cwd, *args, ok=True):
        p = subprocess.run(['git', '-c', 'user.name=BTD Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgSign=false', *args], cwd=cwd, env=env, text=True, capture_output=True, timeout=15)
        if ok:
            assert p.returncode == 0, p.stderr
        return p
    def head(p):
        return git(p, 'rev-parse', 'HEAD').stdout.strip()
    def clean(p):
        return git(p, 'status', '--porcelain').stdout == ''
    a = base / 'quote-lab'
    a.mkdir()
    git(a, 'init', '-q', '-b', 'practice')
    (a/'brief.txt').write_text('Quantity max: 10\n', encoding='utf-8')
    (a/'notes.txt').write_text('Synthetic notes\n', encoding='utf-8')
    git(a, 'add', '--', 'brief.txt', 'notes.txt')
    git(a, 'commit', '-qm', 'Initial fixture')
    old = head(a)
    (a/'brief.txt').write_text('Quantity max: 8\n', encoding='utf-8')
    d = git(a, 'diff', '--', 'brief.txt').stdout
    check('F06.02 unstaged diff', '-Quantity max: 10' in d and '+Quantity max: 8' in d)
    check('F06.02 HEAD unchanged before commit', head(a) == old)
    git(a, 'add', '--', 'brief.txt')
    check('F06.02 exact staged allowlist', git(a, 'diff', '--cached', '--name-only').stdout.strip() == 'brief.txt')
    git(a, 'commit', '-qm', 'Change quantity limit')
    reviewed = head(a)
    check('F06.02 new commit and readback', reviewed != old and git(a, 'show', 'HEAD:brief.txt').stdout == 'Quantity max: 8\n')
    check('F06.02 clean after commit', clean(a))
    git(a, 'switch', '-qc', 'lab-restore')
    check('F06.03 selected branch', git(a, 'branch', '--show-current').stdout.strip() == 'lab-restore')
    (a/'notes.txt').write_text('Temporary mistake\n', encoding='utf-8')
    check('F06.03 deliberate dirty file', not clean(a))
    git(a, 'restore', '--source=HEAD', '--worktree', '--', 'notes.txt')
    check('F06.03 restore exact file', (a/'notes.txt').read_text() == 'Synthetic notes\n' and clean(a))
    check('F06.03 unrelated file unchanged', (a/'brief.txt').read_text() == 'Quantity max: 8\n')
    (a/'notes.txt').write_text('Committed experiment\n', encoding='utf-8')
    git(a, 'add', '--', 'notes.txt')
    git(a, 'commit', '-qm', 'Experiment')
    experiment = head(a)
    git(a, 'revert', '--no-edit', 'HEAD')
    check('F06.03 revert new commit', head(a) != experiment and git(a, 'rev-parse', 'HEAD^').stdout.strip() == experiment)
    check('F06.03 revert restores bytes', (a/'notes.txt').read_text() == 'Synthetic notes\n')
    git(a, 'switch', '-q', 'practice')
    check('F06.03 original branch unchanged', head(a) == reviewed and clean(a))
    remote = base/'remote.git'
    git(base, 'init', '--bare', '-q', '-b', 'practice', str(remote))
    git(a, 'remote', 'add', 'origin', str(remote))
    git(a, 'push', '-u', 'origin', 'practice')
    check('F06.05 initial local remote readback', git(remote, 'rev-parse', 'refs/heads/practice').stdout.strip() == head(a))
    b = base/'clone-b'
    git(base, 'clone', '-q', '--', str(remote), str(b))
    check('F06.05 actual clone equal SHA', head(b) == head(a))
    (a/'notes.txt').write_text('Synced revision\n', encoding='utf-8')
    git(a, 'add', '--', 'notes.txt')
    git(a, 'commit', '-qm', 'Sync revision')
    git(a, 'push', 'origin', 'practice')
    before = head(b)
    git(b, 'fetch', 'origin')
    check('F06.05 fetch does not move HEAD', head(b) == before and git(b, 'rev-parse', 'origin/practice').stdout.strip() == head(a))
    check('F06.05 inspect incoming diff', git(b, 'diff', '--name-only', 'HEAD', 'origin/practice').stdout.strip() == 'notes.txt')
    (b/'brief.txt').write_text('Uncommitted practice change\n', encoding='utf-8')
    check('F06.05 dirty preflight stop', not clean(b) and head(b) == before)
    git(b, 'restore', '--source=HEAD', '--worktree', '--', 'brief.txt')
    check('F06.05 clean preflight', clean(b))
    git(b, 'pull', '--ff-only', 'origin', 'practice')
    check('F06.05 fast-forward same SHA and bytes', head(b) == head(a) and (b/'notes.txt').read_bytes() == (a/'notes.txt').read_bytes())
    (a/'notes.txt').write_text('Remote divergence\n', encoding='utf-8')
    git(a, 'add', '--', 'notes.txt')
    git(a, 'commit', '-qm', 'Remote change')
    git(a, 'push', 'origin', 'practice')
    (b/'brief.txt').write_text('Local divergence\n', encoding='utf-8')
    git(b, 'add', '--', 'brief.txt')
    git(b, 'commit', '-qm', 'Local change')
    local = head(b)
    git(b, 'fetch', 'origin')
    p = git(b, 'pull', '--ff-only', 'origin', 'practice', ok=False)
    check('F06.05 divergent ff-only refused', p.returncode != 0 and head(b) == local and clean(b))
    p = git(b, 'push', 'origin', 'practice', ok=False)
    check('F06.05 non-fast-forward push refused', p.returncode != 0 and git(remote, 'rev-parse', 'refs/heads/practice').stdout.strip() == head(a))
    check('F06.05 no local history loss', (b/'brief.txt').read_text() == 'Local divergence\n')
print('TOTAL', count, 'PASS')
