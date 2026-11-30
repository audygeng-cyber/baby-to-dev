# BTD-R4-03C — browser/live verified; learner acceptance pending (2026-11-30)

## Latest verified result — supersedes earlier access blockers below
Source commit a7d3936e7eb5b8d8a5ef2c519752b617dfc530a6. Direct Actions API confirms push run 46425389137 SUCCESS and Pages deployment 46425388087 SUCCESS.
- Chromium job 141870893096: V3_SINGLE_LOCAL_PASS viewport=390/1280; R4_LEARNER_FLOW_PASS viewport=390 and 1280.
- Live job 141870893433: V3_SINGLE_LIVE_PASS viewport=390/1280; R4_LIVE_BYTES_MATCH=1; R4_LEARNER_FLOW_PASS viewport=390 and 1280.
- Pages build/report/deploy jobs 141870896515/141871094636/141871094738 all SUCCESS.
- Readback on main 56cd0d6c88736a485ecf0145c7bcded4781abf8d: R4 HTML blob 12afdf37a78d95a8ed7b6f624642280678cbe60e and test blob e448087e16cb180be54c557efbf8d5c452c06d2e match pinned source. Prior local component checks need not be repeated.
- Test covers seven lessons, quiz feedback, CSV import/export/download, invalid data rejection, summary, backup and restore, viewport overflow and page errors with synthetic fixtures. Live byte match was observed by CI, not a new live fetch in this session.
- Evidence: https://github.com/audygeng-cyber/baby-to-dev/actions/runs/46425389137 and https://github.com/audygeng-cyber/baby-to-dev/actions/runs/46425388087
- Next: actual owner/learner review of seven-lesson pilot https://audygeng-cyber.github.io/baby-to-dev/r4-pilot/ and verify required genuine screenshots/Thai videos before full acceptance. Real external AI/PC-created artifact, learner understanding, physical devices and G01 remain unverified. No R4-04, no expansion, no app edits, no paid service or Thai Legal changes. Documentation-only update.

## Historical verification notes
# BTD-R4-03C — active verification (2026-11-30)
R4 pilot rewrite, seven existing units only. Source commit a7d3936e7eb5b8d8a5ef2c519752b617dfc530a6; HTML blob 12afdf37a78d95a8ed7b6f624642280678cbe60e. See r4-pilot/R4_03C_LEARNING_REWRITE.md.

## Verified in this session
Exact source inline JavaScript parsed and executed using DOM doubles (not Chromium or a physical device). 17/17 assertions: initial counts; add; duplicate/blank/invalid status/invalid ID rejection; filter without changing counts; Thai CSV import; BOM/CRLF; duplicate and bad header rejection without mutation; CSV export; roundtrip and inactive member; summary; checkpoint data; invalid checkpoint duplicate rejection; seven lesson render calls with DOM doubles. No browser, actual downloads, external AI, real learner files or learner mastery inferred from this result.
Combined statuses empty; PR-filtered workflow query empty, neither proves absence nor failure of push runs. Actions and live Pages unreachable from this session. Need actual R4 browser/live workflow run and logs (390/1280 and R4_LIVE_BYTES_MATCH=1), then learner feedback. Original owner-required screenshots/Thai videos not verified; do not claim complete media review. No R4-04 or expansion until acceptance. No WebApp code changes, paid services, learner data mutation or Thai Legal changes. G01 unverified.
Resume here, not stale A2-007. Retain prior instructions below for historical context.

## Additional browser component verification
Chromium 144.0.7559.96 / Playwright, local isolated fixture markup, actual browser file selection, Blob download and byte readback. Source handlers copied from pinned R4 HTML blob 12afdf37a78d95a8ed7b6f624642280678cbe60e, section const seed= through just before const providers=; 4299 UTF-8 bytes; FNV-1a 32-bit 929a2c9d matched between connector source and local copy; local SHA256 80087c48d130cc02313f270526ab6c4f9271ae4a793d449976c6083a3e063055. 14/14 component checks, seven per viewport (390/1280): sample CSV exact UTF-8 download, BOM/CRLF import, exact exported CSV, fresh fixture and import, rejected duplicate CSV preserves data, summary exact bytes, no page errors. Initial file:// fixture navigation blocked; setContent used for isolated markup as in existing R4 test pattern. Not full original markup, not full R4 browser suite, not actual device, not learner acceptance. Public Pages and Actions web retrieval failed; local DNS unavailable. Full source browser and live byte-match remain unverified. Next obtain actual Actions run URL for source commit a7d3936e or owner test feedback. Do not repeat component checks unless source changes.

## Previous ticket (historical)
# BTD-V3-PRACTICE-R2 — active
Owner requests one concise, hands-on course using available AI Browser + PC/VS Code, choice questions and actual digital work. Current 30/285 revised; old UI/data retired from main tree only, history retained. See v3-preview/RELEASE_SCOPE.md. Verify Pages and V3 CI then continue A2-007; preserve original gate obligations; no D008 legacy, no paid services, no learner data mutation or Thai Legal changes.
