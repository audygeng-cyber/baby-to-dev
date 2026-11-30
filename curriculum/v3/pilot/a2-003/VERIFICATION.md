# A2-003 actual author verification — 2026-11-30
Environment: isolated Linux (container); Python 3.13.5, Node v22.16.0, npm 10.9.2, pip 25.1.1, Bash 5.2.37, Git 2.47.3. PowerShell executable absent. Hardware inventory commands tested only inside Linux container; no GPU or physical host claim, no Windows, mobile, actual learner or independent reviewer result. Existing runtimes only, no package installation. Test creates temporary workspace with copies of synthetic fixtures and observes owned Python process, then finishes via newline. No external network action in test instructions; network traffic not monitored.
Exact tested Git blobs: verify_pilot.py 1290ddc49d0f594fc89a5c2a40d559698931048e; fixtures/hello.js 23dd32fc862d7884c45ec545dc3bba0dfc87526a; hello.py 3e0749b83c9d49162c607c48ba16d41bad3bff7e; package.json f050f53d77f4885e7c016786d7360071a9ff401a; process_demo.py ab1fcff8124e74c1055ef7679ade35429be1c329; requirements.txt 0056aff5b79c611e66a240c37da6ff6c2188cc90.
```
PASS F03.01 kernel inventory
PASS F03.01 CPU inventory
PASS F03.01 RAM inventory
PASS F03.01 storage inventory
PASS F03.02 ready line
PASS F03.02 owned process running
PASS F03.02 normal exit
PASS F03.02 script remains
PASS F03.03 Python executable
PASS F03.03 Python version
PASS F03.03 Node executable
PASS F03.03 Node version
PASS F03.03 missing command resolution
PASS F03.04 initial hello.py
PASS F03.04 changed hello.py
PASS F03.04 missing file hello.py
PASS F03.04 initial hello.js
PASS F03.04 changed hello.js
PASS F03.04 missing file hello.js
PASS F03.05 manifest private
PASS F03.05 no declared npm dependencies
PASS F03.05 script runs actual Node
PASS F03.05 no declared Python requirements
PASS F03.05 pip version for selected interpreter
PASS F03.05 no dependency install in workspace
PASS fixture originals unchanged
TOTAL 26 PASS
```
No claim all learner GUI steps executed. Process test uses Python fixture as author check, not a hidden prerequisite for F03.02. Source search excerpts reviewed: Microsoft computer inventory and WSL, Node.js introduction, npm manifest/dependencies, Python Packaging pip/venv. Additional official links provided for verification in learner environment. A2-003 technical author check passed within tested scope; independent review and novice outcomes still open. 
