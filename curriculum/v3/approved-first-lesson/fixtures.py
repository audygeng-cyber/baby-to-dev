from pathlib import Path
from openpyxl import Workbook
from datetime import date
p=Path('/tmp/btd-gs01');p.mkdir(exist_ok=True)
for kind in ('good','dup','formula','extra','multi','numeric'):
 w=Workbook();s=w.active
 s.append(['รหัสสมาชิก','ชื่อสมาชิก','วันที่สมัคร','สถานะสมาชิก'])
 for i in range(1,6):s.append([f'M{i:03}',f'สมาชิก {i}',date(2026,11,i),'ปกติ' if i<4 else 'ลาออก'])
 if kind=='dup':s['A6']='M004'
 if kind=='formula':s['B6']='=1+1'
 if kind=='extra':s['E6']='extra'
 if kind=='numeric':s['C6']=46000;s['C6'].number_format='General'
 if kind=='multi':w.create_sheet('extra')
 w.save(p/(kind+'.xlsx'))
print('GS01_FIXTURES_CREATED=6')
