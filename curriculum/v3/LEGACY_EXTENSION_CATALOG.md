# Legacy extension catalog (draft; retention not retirement)
All 21 EXTENSION rows from LEGACY_TITLE_SCOPE_CROSSWALK.csv retained; exact title/scope remains in original. Candidate tasks only, not authored or source-verified. No new install/service/paid access. Blocked prerequisites remain blocked.
| Legacy ID | V3 group | Practical intent | Verification |
|---|---|---|---|
| D003.07 | B06 | compare WSL/Docker/Supabase boundaries in actual environment inventory | explain differences; no install |
| D028.03 | P07 | inspect Codespaces access/quota versus local Git | actual limit or unavailable; no paid provision |
| D033.05 | B04 | ROW_NUMBER on disposable SQL data | partition order and readback |
| D037.05 | S02 | diagram OAuth redirect/session; inspect provider docs | state/secret boundary; actual integration separate |
| D041.05 | A01 | inspect documented LLM request/response synthetic payload | context/result/error and credential boundary |
| D048.06 | S07 | compare GAS versioning and clasp/Git; sandbox if authorized | version readback, no scope expansion |
| D055.05 | X06 | inspect packaging options; sandbox build if available | opens on target device or blocked |
| D057.08 | B06 | compare scraper local/container runtime on allowed fixture | versions/output/resources |
| D058.04 | D02 | evaluate XPath on allowed HTML fixture | known matches/missing-node case |
| D059.02 | D02 | bounded Scrapy on authorized fixture/local page | request/response/stop |
| D065.05 | A02 | compare documented BPE/WordPiece/Unigram sample | distinguish Thai words and tokens; version |
| D065.06 | A02 | inspect Thai POS/NER sample | label errors; no legal conclusion |
| D065.07 | A02 | compare inference/cache on same synthetic cases | actual resources/version or blocked |
| D066.03 | A02 | compare E5/BGE-M3 on fixed authorized Thai cases if available | same denominator/version and rights |
| D066.07 | A03 | compare exact vector search and index on fixture | recall/time same cases |
| D067.07 | A03 | compare ranking versus cross-encoder rerank | same relevance labels; regressions |
| D068.06 | A01 | inspect OpenRouter routing/cost; optional allowed request | observed vs documented; no paid call |
| D069.07 | A01 | inspect local Llama resource/license; run if available | version/output or blocked |
| D081.03 | X01 | review MCP schema/permissions and bounded example | deny unapproved write; no install |
| D081.04 | X01 | compare provider choices for bounded requirement | quality/cost evidence or unknown |
| D081.07 | X01 | compare Superbot/relay/OpenRouter with manual Git handoff | identity/permission/cost; no installation |
Non-extension rows also include specific WSL, GAS services, Electron, search/index and OCS/Deka scopes. Still need exact criterion mapping across all 571, actual D001–D007 content review, official source versions and owner decision on mandatory/optional scope. No removal decision.
