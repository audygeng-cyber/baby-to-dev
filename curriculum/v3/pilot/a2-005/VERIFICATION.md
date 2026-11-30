# A2-005 actual author verification — 2026-11-30
Executed Python 3.13.5 and Git 2.47.3 in isolated Linux container. Exact tested script Git blob a42295e68ae9bb955afc75e2c5fbf5da699e7244. Temporary local repo A, branch lab-restore, local bare remote, clone B, synthetic data and identity; no GitHub remote, no external service, no package installation. Author test isolates Git config/uses synthetic identity; not instructions to bypass learner policy. Actual stdout:
```
PASS F06.02 unstaged diff
PASS F06.02 HEAD unchanged before commit
PASS F06.02 exact staged allowlist
PASS F06.02 new commit and readback
PASS F06.02 clean after commit
PASS F06.03 selected branch
PASS F06.03 deliberate dirty file
PASS F06.03 restore exact file
PASS F06.03 unrelated file unchanged
PASS F06.03 revert new commit
PASS F06.03 revert restores bytes
PASS F06.03 original branch unchanged
PASS F06.05 initial local remote readback
PASS F06.05 actual clone equal SHA
PASS F06.05 fetch does not move HEAD
PASS F06.05 inspect incoming diff
PASS F06.05 dirty preflight stop
PASS F06.05 clean preflight
PASS F06.05 fast-forward same SHA and bytes
PASS F06.05 divergent ff-only refused
PASS F06.05 non-fast-forward push refused
PASS F06.05 no local history loss
TOTAL 22 PASS
``
5 diff/commit + 7 branch/restore/revert + 10 sync checks. Dirty case checks the precondition and leaves HEAD unchanged; it does not run pull on dirty tree. Author restores an intentionally disposable test edit before clean integration; not permission to discard real work. Divergent clean-tree pull and push were actually attempted and refused; both history and local content preserved. Windows/PowerShell, private GitHub learner remote, browser mobile editing and physical two-device proof not verified; F06.04 remains BLOCKED. P06.01 conceptual requirement must be assessed on actual learner artifact; no learner or independent reviewer result. Source evidence checked via official Git overview/restore/pull, GitHub editing/connecting and GOV.UK writing user stories search excerpts. Additional URLs are reference links; not all individual pages inspected. No G01 pass or production claim.
