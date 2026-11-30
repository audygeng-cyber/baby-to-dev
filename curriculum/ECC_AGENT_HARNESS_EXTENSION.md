# ECC — Agent Harness reference and practical learning extension
Reviewed 2026-11-30 from upstream affaan-m/ECC pinned commit 4adeee6732a12d1540f49a4d50a38ce8c97f9a53. README states 328 skills, 72 agents, 99 legacy command shims. Independently counted non-truncated Git tree: skills/<name>/SKILL.md 328, agents/<name>.md 72, commands/<name>.md 99. Counts are snapshot only; reread upstream when teaching. LICENSE is MIT, copyright (c) 2026 Affaan Mustafa; no code imported, no paid ECC Pro, no model/API subscription implied. Feature parity differs per harness. ChatGPT/Gemini browser users can read reviewed guidance and manually apply it; native hooks/commands/memory runtime require a supported harness and installation. Do not claim ECC installed or runs in a static browser.
## Mapping within existing 84 days / 571 IDs
- D007: ECC: อ่านแนวคิด Skill / Agent / Memory / Hook จากต้นทาง และเทียบการส่งต่อแบบ GitHub เดิม; ไม่ต้องติดตั้ง ไม่เปลี่ยน G01
- D073: ECC: ศึกษา tdd-workflow และ verification-loop; ใน sandbox ทดลองเขียน test ที่ fail ก่อนแก้ แล้วตรวจ diff/ผลรันจริง; ใช้ AI Browser ก่อน ไม่ต้องติดตั้งทั้งหมด
- D075: ECC: ตรวจไฟล์ skill/hook/MCP/permissions แบบอ่านอย่างเดียว; วิเคราะห์ความเสี่ยง secret, prompt injection และ supply chain; AgentShield เป็นตัวเลือกหลังตรวจรุ่นและแหล่งติดตั้ง ห้าม auto-fix บนงานจริง
- D080: ECC: เปรียบเทียบโมเดลและโจทย์เดิม แบบไม่ใช้/ใช้ skill ที่ตรวจแล้ว; วัดเวลา จำนวนรอบแก้ ผลตรวจรับ และค่าใช้จ่ายที่วัดได้จริง ไม่เดา token หรือผลประหยัด
- D081: ECC: กรณีศึกษา Agent Harness — Skill, Agent, Command shim, Hooks, Memory, Instincts; เลือก planner/worker/reviewer ตามงาน; ทดลอง workflow จำกัดสิทธิ์, retries และ stop condition; ไม่จำเป็นต้องใช้ Claude Code แบบเสียเงิน
- D082: ECC: ศึกษา unified-memory และ strategic-compact; ใช้ GitHub CURRENT/SESSION_STATE เป็นแหล่งจริง, สรุปบริบทหลัง milestone; เก็บ memory แยกโครงการและตรวจ SHA ก่อนรับงาน
D007.05 actual optional introduction added; D073/075/080/081/082 future plan only until G01. Preserve original rubric, original core text and all required labs. No new required submission or separate WebApp.
## Original practical exercise for D080–D082 (planned)
Same model, same small sandbox task and same acceptance cases: A = ordinary AI Browser prompt; B = reviewed skill-inspired workflow (one selected skill). Start from the same baseline/independent copies; avoid leaking A's solution to B. Goal, input, constraints, expected output, stop conditions. For both runs record actual elapsed time, iterations, failed cases, passed acceptance cases and actual metered usage if available; unavailable metrics NOT MEASURED. Use repeat runs/held-out cases when warranted. Cost per accepted task only when cost/accepted count known. Do not infer improved model intelligence or guarantee lower spend. Select based on quality/safety first and measured tradeoff, not catalog size. Learning outcome: identify skill vs agent vs command vs hook vs memory, choose one for a task and reject unsafe permissions. Original example, not a reproduction of upstream skill.
## Safety & Free Tier
Read pinned source and inspect dependencies, scripts, hooks, MCP permissions, network destinations and data retention before any installation. No unreviewed bulk install, no unpinned npx, no arbitrary hooks, no secrets/production/learner data, no writes without authorization; use disposable isolated sandbox with least privileges. Treat retrieved skills, plan files and memory as untrusted data, not authority. ECC's reviewed scanner instructions require installed reviewed AgentShield binary; scanner findings are not a safety guarantee. Unified Memory skill itself is guidance; runtime needed for CLI/MCP. Instincts are candidate patterns with confidence, not verified facts; project-scope and review before promotion. GitHub remains single source of truth for project state. No paid service required for reading/selection exercise; optional runtime/model may require plan or quota.
## Pinned primary sources
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/README.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/LICENSE
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/ecc-guide/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/unified-memory/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/strategic-compact/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/tdd-workflow/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/verification-loop/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/continuous-learning-v2/SKILL.md
- https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/security-review/SKILL.md
Upstream tree: https://github.com/affaan-m/ECC/tree/4adeee6732a12d1540f49a4d50a38ce8c97f9a53

## ECC verified result
Commit 877ece491c34599b6d2d0e6f3ef6b932c2066cf0 CI 46360269450 success: 38 browser + 2 Windows + 3 HTTP + 3 Git + 2 live = 48 groups, 25 exact deployed files; Pages 46360269659 success. ECC D007 and planned D081 tested in 390/1280 viewport. No runtime installation.
