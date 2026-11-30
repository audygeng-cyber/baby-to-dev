"""Author-side fixture checks only. No learner result or Windows GUI claim."""
from pathlib import Path
import hashlib
import shutil
import tempfile
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
passed = []
def check(name, condition):
    assert condition, name
    passed.append(name)
    print('PASS', name)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', headless=True, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 360, 'height': 800})
    errors, requests = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url))
    page.set_content((root / 'orientation.html').read_text(encoding='utf-8'))
    check('initial state', page.locator('#result').inner_text() == 'ยังไม่ได้คำนวณ')
    for q, price, expected in [('2','125','ยอดรวม 2.50 บาท'), ('10','100000','ยอดรวม 10000.00 บาท'), ('1','0','ยอดรวม 0.00 บาท'), ('0','125',None), ('11','125',None), ('','125',None), ('1.5','125',None), ('-1','125',None), ('2','',None), ('2','-1',None), ('2','100001',None), ('2','0.5',None), ('3','250','ยอดรวม 7.50 บาท')]:
        page.locator('#qty').fill(q)
        page.locator('#price').fill(price)
        page.get_by_role('button', name='คำนวณยอด').click()
        actual = page.locator('#result').inner_text()
        check(f'input {q!r} {price!r}', actual == expected if expected else actual.startswith('ข้อมูลไม่ถูกต้อง') and 'ยอดรวม' not in actual)
    check('360px viewport no horizontal overflow', page.evaluate('document.documentElement.scrollWidth <= innerWidth'))
    page.locator('#qty').focus()
    page.keyboard.press('Tab')
    check('keyboard tab reaches price', page.locator('#price').evaluate('(el)=>el===document.activeElement'))
    check('no JS errors', not errors)
    check('no network requests in injected document', not requests)
    browser.close()

with tempfile.TemporaryDirectory(prefix='btd-a2-') as tmp:
    base = Path(tmp)
    workspace = base / 'quote-lab'
    workspace.mkdir()
    brief = workspace / 'brief.txt'
    content = 'ผู้ใช้: เจ้าหน้าที่ขาย\nปัญหา: ตรวจยอดก่อนทำใบเสนอราคา\nข้อมูล: สมมติ\n'
    brief.write_text(content, encoding='utf-8')
    check('F02.01 Thai UTF-8 readback', brief.read_text(encoding='utf-8') == content)
    try:
        workspace.mkdir()
        duplicate_blocked = False
    except FileExistsError:
        duplicate_blocked = True
    check('existing workspace protected by exclusive create', duplicate_blocked and brief.read_text(encoding='utf-8') == content)
    assets = workspace / 'samples'
    assets.mkdir()
    copy = assets / 'brief-copy.txt'
    shutil.copyfile(brief, copy)
    digest = hashlib.sha256(copy.read_bytes()).hexdigest()
    renamed = copy.rename(assets / 'brief-copy.html')
    check('F02.02 rename preserves bytes', hashlib.sha256(renamed.read_bytes()).hexdigest() == digest and not copy.exists())
    check('F02.02 original preserved', brief.read_bytes() == renamed.read_bytes())
    check('F02.02 relative path resolution', (workspace / 'samples' / 'brief-copy.html').resolve() == renamed.resolve())
    check('F02.02 missing path is not file', not (workspace / 'brief-copy.html').is_file())
print('TOTAL', len(passed), 'PASS')
