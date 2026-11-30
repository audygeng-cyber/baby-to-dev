# Q01 — Source evidence audit (2026-11-30)
Inventory checked from MASTER_KNOWLEDGE_REGISTRY.csv: 65 entries, evidence labels preserved. PINNED_SOURCE 1, PRIOR_SUMMARY 1, OWNER_REPORTED 2, PARTIAL_PRIOR 1, PRIOR_REFERENCE 2, SOURCE_READ 3, PRIOR_README 6, PRIMARY_WEB 6, COVER_ONLY 2, PINNED_PRIOR_README 10, PRIOR_CONVERSATION_REVIEW 28, UNRESOLVED_IDENTITY 3. Six have no URL (SRC17/18/19/55/60/61). Inventory is not 65 independently verified content sources; titles/README/cover cannot prove technical claims, licenses or capabilities. MilerDev full video metadata/transcripts unavailable; do not claim watched all. No source material reproduced.
## Targeted official documentation cross-check
Search results from official documentation inspected this workset; no runtime or full source audit. Pin exact applicable versions before authoring.
| Source | Relevant scope | Design consequence |
|---|---|---|
| https://developer.mozilla.org/en-US/curriculum/core/ | frontend standards, HTML/CSS/JS/accessibility | early web model and accessibility/JS foundation before framework mastery |
| https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app | Spreadsheet service class | make Sheets actual named service lab in S07 |
| https://developers.google.com/apps-script/reference/lock/ | lock scopes/concurrent access | preserve trigger/replay/concurrency lab |
| https://developers.google.com/apps-script/reference/properties/properties-service | document/script/user property scope | preserve state scope; no unreviewed secret storage |
| https://docs.docker.com/compose/how-tos/startup-order/ | depends_on/healthcheck/service_healthy | explicit readiness failure case in B07 |
| https://supabase.com/docs/guides/database/postgres/row-level-security and https://supabase.com/docs/guides/getting-started/api-keys | RLS and privileged key boundary | signed A/B allow/deny and no secret in browser, review current API keys |
| https://pythainlp.org/docs/5.3.3/api/tokenize.html | word_tokenize/sent_tokenize, engine/custom dictionary | preserve named Thai tokenizer lab and fixed input set; this is reference version, not installed or required version |
| https://www.electronjs.org/docs/latest/tutorial/security/ and https://www.electronjs.org/docs/latest/tutorial/context-isolation/ | context isolation and IPC restrictions | separate desktop security lab if route selected |
No benchmark, actual billing, permission, learner validation or installed tool claimed. For each authored lesson pin source URL/version, check license/security/permissions/cost, record supported/unsupported features, run exact exercise and failure case. Source gaps remain for other candidate lessons, legal native source permissions, 65-registry depth and all-video research. Do not install agents/skills or activate paid services to close documentation gaps without approval.
