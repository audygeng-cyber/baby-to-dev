"""A2-004 author tests: actual loopback HTTP and disposable Git, no external network."""
from pathlib import Path
import http.client
import json
import os
import signal
import subprocess
import sys
import tempfile
import time

root = Path(__file__).resolve().parent
count = 0

def check(name, ok):
    global count
    assert ok, name
    count += 1
    print('PASS', name, flush=True)

def request(path):
    conn = http.client.HTTPConnection('127.0.0.1', 8765, timeout=2)
    try:
        conn.request('GET', path)
        r = conn.getresponse()
        return r.status, r.getheader('Content-Type'), r.read()
    finally:
        conn.close()

with subprocess.Popen([sys.executable, '-u', str(root / 'fixtures/server.py')], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding='utf-8') as server:
    try:
        ready = server.stdout.readline().strip()
        check('HTTP own server ready', ready == 'Open http://127.0.0.1:8765/ (Ctrl+C to stop)' and server.poll() is None)
        status, mime, body = request('/')
        check('GET / 200 HTML', status == 200 and mime.startswith('text/html') and b'D004' in body)
        status, mime, body = request('/api/document')
        check('GET document 200 JSON', status == 200 and mime.startswith('application/json'))
        data = json.loads(body)
        check('JSON fixture identity and Thai', data == {'id':'DEMO-1','text':'ข้อความสมมติสำหรับฝึกเท่านั้น','fixture':True})
        status, mime, body = request('/not-found-a2')
        check('GET missing 404', status == 404 and body == b'Not found')
        status, mime, body = request('/api/error')
        check('GET deliberate 500', status == 500 and json.loads(body)['error'] == 'intentional fixture error')
        check('HTTP readback unchanged', json.loads(request('/api/document')[2]) == data)
    finally:
        if server.poll() is None:
            server.send_signal(signal.SIGINT)
            server.wait(timeout=5)
    check('own server stopped', server.returncode == 0)
    try:
        request('/')
        stopped = False
    except OSError:
        stopped = True
    check('connection failure after stop', stopped)

with tempfile.TemporaryDirectory(prefix='btd-a2-004-') as tmp:
    base = Path(tmp)
    work = base / 'quote-lab'
    work.mkdir()
    env = {**os.environ, 'GIT_CONFIG_NOSYSTEM':'1', 'GIT_CONFIG_GLOBAL':os.devnull, 'GIT_TERMINAL_PROMPT':'0'}
    env = {k:v for k,v in env.items() if k not in ('GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE')}
    def git(*args, cwd=work):
        return subprocess.run(['git', *args], cwd=cwd, env=env, capture_output=True, text=True, encoding='utf-8', timeout=10)
    (work / 'brief.txt').write_text('Quote Lab: synthetic only\n', encoding='utf-8')
    (work / '.gitignore').write_text('.env\n.env.*\n!.env.example\n/private/\n', encoding='utf-8')
    (work / '.env.example').write_text('APP_MODE=demo\nAPI_TOKEN=\n', encoding='utf-8')
    (work / '.env').write_text('API_TOKEN=DEMO_NOT_A_CREDENTIAL\n', encoding='utf-8')
    check('Git init isolated', git('init','-q').returncode == 0)
    check('Git root correct', Path(git('rev-parse','--show-toplevel').stdout.strip()).resolve() == work.resolve())
    check('Git ignore dummy', git('check-ignore','-q','--','.env').returncode == 0)
    check('Git example not ignored', git('check-ignore','-q','--','.env.example').returncode == 1)
    check('Git explicit add', git('add','--','brief.txt','.gitignore','.env.example').returncode == 0)
    staged = set(git('diff','--cached','--name-only').stdout.splitlines())
    check('Git stage allowlist exact', staged == {'brief.txt','.gitignore','.env.example'})
    check('Git commit', git('-c','user.name=BTD Fixture','-c','user.email=fixture@example.invalid','-c','commit.gpgSign=false','commit','-m','Initial Quote Lab').returncode == 0)
    sha = git('rev-parse','HEAD').stdout.strip()
    check('Git SHA resolves commit', bool(sha) and git('cat-file','-t',sha).stdout.strip() == 'commit')
    check('Git committed file readback', git('show','HEAD:brief.txt').stdout == (work / 'brief.txt').read_text())
    check('Git no secret in tree', set(git('ls-tree','--name-only','HEAD').stdout.splitlines()) == staged)
    check('Git clean status', git('status','--porcelain').stdout == '')
    check('Git no remote on original', git('remote').stdout == '')
    clone = base / 'clone'
    check('Git actual local clone', git('clone','--quiet','--',str(work),str(clone),cwd=base).returncode == 0)
    check('Git clone same SHA', git('rev-parse','HEAD',cwd=clone).stdout.strip() == sha)
    check('Git clone same bytes no dummy', (clone/'brief.txt').read_bytes() == (work/'brief.txt').read_bytes() and not (clone/'.env').exists())
print('TOTAL', count, 'PASS')
