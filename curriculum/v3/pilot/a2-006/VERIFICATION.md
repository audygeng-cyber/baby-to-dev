# A2-006 actual local preview author verification — 2026-11-30
Exact tested compact HTML SHA-256 d5dbee691e583479846977a72df16434aade3c59ffc7a8f0a0ce6a9fbd682e87; git blob ae5aa5b04e83b1d04b0ca3a8ddb7437f8b3d3a45. Isolated Linux Chromium/Playwright. Attempted file navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. Initial fallback on same navigating page failed (execution context destroyed); opened clean page and used set_content on exact HTML bytes, no policy bypass or successful local file navigation claimed. 27 checks passed:
```
PASS catalog 30 unique
PASS 25 summaries explicitly marked
PASS 5 full new lessons
FILE_NAVIGATION_BLOCKED_OR_FAILED Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR
BROWSER_MODE set_content
PASS initial lesson
PASS all 30 lesson buttons
PASS mobile width 360 no overflow
PASS calculator normal
PASS calculator rejects empty
PASS calculator rejects out of range
PASS next lesson
PASS note isolated by lesson
PASS return restores temporary note
PASS actual export filename and bytes
PASS search exact
PASS selected HTML lesson
PASS actual HTML rendered
PASS HTML changes rendered
PASS HTML anchor matches target
PASS HTML user input escaped
PASS sandboxed iframe no scripts
PASS level L02 filter
PASS level L01 filter
PASS empty search state
PASS desktop no overflow
PASS last lesson disables next
PASS no JS errors
PASS no external requests during actual interactions
TOTAL 27 PASS
``
These checks apply only to the exact compact preview with 25 summarized and 5 full lessons. Full variant embeds all 30 canonical structured objects, shares identical HTML/JS outside the data block; it has structural readback verification, not separate browser runtime. Anchor target existence checked, actual activation/scroll and image alt cases for learner HTML not tested. No physical mobile/Windows, actual learner artifact, reviewer, integration with V2.2, actual file URL or hosted navigation verified. No G01 or A4 final acceptance. No paid service/install. No private learner data or deployment. Notes transient; explicit local text export.
