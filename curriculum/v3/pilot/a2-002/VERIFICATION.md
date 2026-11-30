# A2-002 actual author verification — 2026-11-30
Linux container; Python 3.13.5; Bash 5.2.37; Git 2.47.3. PowerShell executable not found, so Windows/PowerShell and physical Android not tested. Actual script blob 92304f44450a3b7408b217f8133e27d959ba28fb. Tests executed in disposable temporary folder, no remote, no paid services or installs. F04.01 and F04.03 conceptual decisions need actual learner/reviewer evidence; the test is not learner acceptance.
```
PASS F02.03 cwd
PASS F02.03 list
PASS F02.03 UTF-8 read
PASS F02.03 exclusive creation
PASS F02.03 readback
PASS F02.03 overwrite denied
PASS F02.04 actual missing path
PASS F02.04 corrected path
PASS F02.04 relative nested read
PASS F04.02 Git initialized in disposable fixture
PASS F04.02 ignored .env
PASS F04.02 ignored .env.local
PASS F04.02 ignored private/dummy.txt
PASS F04.02 not ignored .env.example
PASS F04.02 not ignored brief.txt
PASS F04.02 not ignored notes.txt
PASS F04.02 empty token placeholder
PASS F04.02 safe status
PASS F04.02 tracked dummy setup
PASS F04.02 tracked file not protected by ignore
PASS original brief preserved
PASS no remote configured
TOTAL 22 PASS
```
Author-only tracked-dummy counterexample stages an explicitly synthetic dummy in an isolated repository; no commit or push, not learner command. Test validates core Bash/file/Git behaviors, not all interactive instructions or learner understanding. Source claims checked via official excerpts: Git ignore/check-ignore, Microsoft PowerShell variables/New-Item/error handling, GNU Bash manual and VS Code Workspace Trust, GitHub leaked secret guidance. No physical device or independent review of A2-002 received. Review and Windows run remain open.
