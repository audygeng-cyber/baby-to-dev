# A2-004 actual author verification — 2026-11-30
Isolated Linux container, Python 3.13.5, Git 2.47.3; PowerShell not found. Exact fixture blob 13eb76714b7ccd2bc0ae2062123a57e04de2c23b (reused D004 at parent 6697d63a2bdc88ffdd22bc6539a9aa370fb5bd50); test blob e3a057b45a611a2404913668598b45870e31a5b3. Actual subprocess started server on 127.0.0.1:8765; Python http.client made real requests; process stopped with SIGINT to owned child, connection failed afterwards. No browser navigation run here, no Windows/physical device. Actual Git uses temp repository/clone, no remote network, synthetic identity and files. Git test uses isolated author config; not instruction to disable user security controls. No package installation. Actual output:
```
PASS HTTP own server ready
PASS GET / 200 HTML
PASS GET document 200 JSON
PASS JSON fixture identity and Thai
PASS GET missing 404
PASS GET deliberate 500
PASS HTTP readback unchanged
PASS own server stopped
PASS connection failure after stop
PASS Git init isolated
PASS Git root correct
PASS Git ignore dummy
PASS Git example not ignored
PASS Git explicit add
PASS Git stage allowlist exact
PASS Git commit
PASS Git SHA resolves commit
PASS Git committed file readback
PASS Git no secret in tree
PASS Git clean status
PASS Git no remote on original
PASS Git actual local clone
PASS Git clone same SHA
PASS Git clone same bytes no dummy
TOTAL 24 PASS
```
9 HTTP and 15 Git checks. Actual GET 200/404/500 and stopped connection tested; not browser DOM/Network UI. No actual learner or independent reviewer outcomes, no external AI call for F05.01–03; those require learner artifacts and review. No learner GitHub private repo created or remote clone. All scope-specific missing results remain unverified/blocked. Official Python/MDN HTTP, OpenAI guidance, Git and GitHub cloning references consulted; exact learner versions/permissions still need checking. Source code retained unchanged from D004; no actual legal data. 
