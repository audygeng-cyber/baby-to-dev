"""Author tests: real Bash/Git in disposable local workspace, not learner scores."""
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

with tempfile.TemporaryDirectory(prefix='btd-a2-002-') as tmp:
    root = Path(tmp)
    work = root / 'quote-lab'
    work.mkdir()
    (work / 'samples').mkdir()
    brief = work / 'brief.txt'
    brief.write_text('ข้อมูลสมมติ\n', encoding='utf-8')
    original = brief.read_bytes()
    env = dict(os.environ, GIT_CONFIG_NOSYSTEM='1', GIT_CONFIG_GLOBAL=os.devnull)
    def run(*args):
        return subprocess.run(args, cwd=work, env=env, capture_output=True, text=True, encoding='utf-8')
    def bash(command):
        return run('bash', '--noprofile', '--norc', '-c', command)
    def git(*args):
        return run('git', *args)
    check('F02.03 cwd', Path(bash('pwd').stdout.strip()) == work)
    check('F02.03 list', 'brief.txt' in bash('ls -1').stdout)
    check('F02.03 UTF-8 read', bash('cat -- ./brief.txt').stdout.encode() == original)
    create = "(set -C; printf '%s\\n' 'input -> total' > ./notes.txt)"
    check('F02.03 exclusive creation', bash(create).returncode == 0)
    check('F02.03 readback', bash('cat -- ./notes.txt').stdout == 'input -> total\n')
    check('F02.03 overwrite denied', bash(create).returncode != 0 and (work / 'notes.txt').read_text() == 'input -> total\n')
    check('F02.04 actual missing path', bash('cat -- ./samples/notes.txt').returncode != 0)
    check('F02.04 corrected path', bash('cat -- ./notes.txt').returncode == 0)
    (work / 'samples' / 'independent.txt').write_text('second fixture\n')
    check('F02.04 relative nested read', bash('cat -- ./samples/independent.txt').stdout == 'second fixture\n')
    (work / '.env.example').write_text('APP_MODE=demo\nAPI_TOKEN=\n')
    (work / '.env').write_text('API_TOKEN=DEMO_NOT_A_CREDENTIAL\n')
    (work / '.env.local').write_text('APP_MODE=demo\n')
    (work / 'private').mkdir()
    (work / 'private' / 'dummy.txt').write_text('synthetic only\n')
    (work / '.gitignore').write_text('.env\n.env.*\n!.env.example\n/private/\n')
    check('F04.02 Git initialized in disposable fixture', git('init','-q').returncode == 0)
    for path in ['.env', '.env.local', 'private/dummy.txt']:
        check('F04.02 ignored '+path, git('check-ignore','-q','--',path).returncode == 0)
    for path in ['.env.example', 'brief.txt', 'notes.txt']:
        check('F04.02 not ignored '+path, git('check-ignore','-q','--',path).returncode == 1)
    check('F04.02 empty token placeholder', 'API_TOKEN=\n' in (work / '.env.example').read_text())
    check('F04.02 safe status', '.env.example' in git('status','--short','--untracked-files=all').stdout and '?? .env\n' not in git('status','--short','--untracked-files=all').stdout)
    # Author-only counterexample: stage a synthetic dummy in this disposable repo.
    check('F04.02 tracked dummy setup', git('add','-f','--','.env').returncode == 0)
    check('F04.02 tracked file not protected by ignore', git('check-ignore','-q','--','.env').returncode == 1 and git('check-ignore','-q','--no-index','--','.env').returncode == 0)
    check('original brief preserved', brief.read_bytes() == original)
    check('no remote configured', git('remote').stdout == '')
print('TOTAL', count, 'PASS')
