# A2-001 author technical verification, 2026-11-30
Actual environment: isolated Linux container, Python 3.13.5, Chromium 144.0.7559.96, Playwright 1.57.0, Git 2.47.3. No installation/paid service. Two attempted navigation tests failed with ERR_BLOCKED_BY_ADMINISTRATOR (file URL and loopback URL). Do not bypass policy. Browser checks performed with Playwright set_content using exact orientation.html bytes; not a successful local file/HTTP navigation. No physical mobile, Windows File Explorer, learner evidence, independent reviewer or real deployment.
Local git blob expected: orientation.html 84ce42cb8385627849359accbce98b8c15193939; verify_pilot.py f945562f1711a346dbf325410713d8e584254092. Verify exact readback after commit.
Actual output:
```
PASS initial state
PASS input '2' '125'
PASS input '10' '100000'
PASS input '1' '0'
PASS input '0' '125'
PASS input '11' '125'
PASS input '' '125'
PASS input '1.5' '125'
PASS input '-1' '125'
PASS input '2' ''
PASS input '2' '-1'
PASS input '2' '100001'
PASS input '2' '0.5'
PASS input '3' '250'
PASS 360px viewport no horizontal overflow
PASS keyboard tab reaches price
PASS no JS errors
PASS no network requests in injected document
PASS F02.01 Thai UTF-8 readback
PASS existing workspace protected by exclusive create
PASS F02.02 rename preserves bytes
PASS F02.02 original preserved
PASS F02.02 relative path resolution
PASS F02.02 missing path is not file
TOTAL 24 PASS
```
18 actual browser checks, 6 actual Linux filesystem checks. Conceptual F01 tasks require human inspection of real learner brief/journey/criteria; author fixture checks do not establish teaching effectiveness. Filesystem checks validate underlying operations with synthetic bytes, not Windows/Android GUI steps. Source references in all 5 lessons are official pages reviewed via search excerpts; exact applicable learner version needs confirmation. No hidden exam variants or grading keys in public repo. A2 not fully accepted: independent reviewer feedback and target-device checks pending; A3 not started.
