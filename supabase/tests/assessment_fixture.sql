-- Synthetic public test data ONLY. Never load into hosted database.
insert into btd_private.assessment_versions(assessment_id,version,day,title,state,questions) values
('FIXTURE-COLORS',1,1,'FIXTURE — ระบบตรวจคะแนน', 'open',
 '[{"id":"q1","prompt":"ข้อมูลฝึก: เลือกสีแดง","type":"single","options":[{"id":"x","text":"แดง"},{"id":"y","text":"น้ำเงิน"}],"correct":["x"]},{"id":"q2","prompt":"ข้อมูลฝึก: เลือก A และ C","type":"multiple","options":[{"id":"a","text":"A"},{"id":"b","text":"B"},{"id":"c","text":"C"}],"correct":["a","c"]}]'),
('FIXTURE-CLOSED',1,1,'FIXTURE closed','closed',
 '[{"id":"q1","prompt":"test","type":"single","options":[{"id":"x","text":"x"},{"id":"y","text":"y"}],"correct":["x"]}]');
