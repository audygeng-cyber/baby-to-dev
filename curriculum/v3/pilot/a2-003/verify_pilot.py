"""Author-side tests only. No installation, network, or learner score."""
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parent / 'fixtures'
count = 0

def check(name, ok):
    global count
    assert ok, name
    count += 1
    print('PASS', name)

def run(*args, cwd=None):
    return subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding='utf-8', timeout=10)

check('F03.01 kernel inventory', bool(run('uname', '-srm').stdout.strip()))
check('F03.01 CPU inventory', run('lscpu').returncode == 0)
check('F03.01 RAM inventory', 'Mem:' in run('free', '-h').stdout)
check('F03.01 storage inventory', run('df', '-h', '.').returncode == 0)
with tempfile.TemporaryDirectory(prefix='btd-a2-003-') as tmp:
    work = Path(tmp)
    for path in root.iterdir():
        shutil.copyfile(path, work / path.name)
    originals = {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in root.iterdir()}
    with subprocess.Popen([sys.executable, '-u', str(work / 'process_demo.py')], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding='utf-8') as proc:
        try:
            check('F03.02 ready line', proc.stdout.readline().strip() == 'Quote Lab process ready')
            check('F03.02 owned process running', proc.poll() is None and run('ps', '-p', str(proc.pid), '-o', 'pid=,comm=').returncode == 0)
            out, err = proc.communicate('\n', timeout=5)
            check('F03.02 normal exit', proc.returncode == 0 and 'Quote Lab process stopped' in out and not err)
            check('F03.02 script remains', (work / 'process_demo.py').is_file())
        finally:
            if proc.poll() is None:
                proc.terminate()
                proc.wait(timeout=5)
    check('F03.03 Python executable', Path(sys.executable).is_file())
    check('F03.03 Python version', run(sys.executable, '--version').stdout.startswith('Python '))
    check('F03.03 Node executable', shutil.which('node') is not None)
    check('F03.03 Node version', run('node', '--version').stdout.startswith('v'))
    check('F03.03 missing command resolution', run('bash', '--noprofile', '--norc', '-c', 'command -v btd_nonexistent_runtime_003').returncode != 0)
    for file, executable in [('hello.py', sys.executable), ('hello.js', 'node')]:
        path = work / file
        result = run(executable, str(path), cwd=work)
        check('F03.04 initial '+file, result.returncode == 0 and result.stdout.strip() == 'Quote Lab ready')
        path.write_text(path.read_text().replace('Quote Lab ready', 'Quote Lab version 2'), encoding='utf-8')
        result = run(executable, str(path), cwd=work)
        check('F03.04 changed '+file, result.returncode == 0 and result.stdout.strip() == 'Quote Lab version 2')
        result = run(executable, str(work / ('missing-' + file)), cwd=work)
        check('F03.04 missing file '+file, result.returncode != 0)
    manifest = json.loads((work / 'package.json').read_text())
    check('F03.05 manifest private', manifest['private'] is True)
    check('F03.05 no declared npm dependencies', manifest['dependencies'] == {} and manifest['devDependencies'] == {})
    check('F03.05 script runs actual Node', manifest['scripts']['hello'] == 'node hello.js' and run('npm', '--version').returncode == 0 and run('npm', 'run', 'hello', '--silent', cwd=work).stdout.strip() == 'Quote Lab version 2')
    check('F03.05 no declared Python requirements', not [s for s in (work / 'requirements.txt').read_text().splitlines() if s.strip() and not s.lstrip().startswith('#')])
    check('F03.05 pip version for selected interpreter', run(sys.executable, '-m', 'pip', '--version').returncode == 0)
    check('F03.05 no dependency install in workspace', not (work / 'node_modules').exists() and not (work / '.venv').exists())
    check('fixture originals unchanged', all(hashlib.sha256((root / k).read_bytes()).hexdigest() == v for k, v in originals.items()))
print('TOTAL', count, 'PASS')
