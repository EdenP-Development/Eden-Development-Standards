# Eden development lessons learned and troubleshooting

PORT-48 — 2026-12-06. Searchable cross-project incident index, not a new mandatory reporting system. Use the original linked records for detailed diagnosis and evidence. Confirm the symptom, environment and applicable version before borrowing a fix.

## Search by symptom

| ID | Symptom / search terms | Status | First action |
| --- | --- | --- | --- |
| LL-001 | GitHub actions unavailable in installed Windows ChatGPT; unexpected Work handoff | Verified workaround; cause unknown | Try authorized browser or Android workflow |
| LL-002 | Private shared audio archive not found by filename search | Verified recovery workaround | Enumerate the existing authorized folder, retrieve and compare hashes |
| LL-003 | Startup music restarts or plays twice | Candidate fix; automated scope only | Inspect single playback owner and startup lifecycle |
| LL-004 | Signed APK update fails or save continuity is threatened | Established prevention / diagnostic procedure | Compare package, certificate and version before attempting upgrade |
| LL-005 | Shared media absent from source-only CI APK | Known build-scope distinction | Verify actual packaged members against canonical manifest |
| LL-006 | Browser audio or SFX silent; music waits for input | Open consumer issue | Separate browser activation, native readiness, gain, mute and real device output |
| LL-007 | Public site fixture passes but third-party embed has extra requests/storage | Verified observation; legal applicability unresolved | Inspect actual unmocked fresh browser behavior |
| LL-008 | Dependency scan passes but release assurance still incomplete | Established evidence boundary | Reconcile actual packaged classes/native libraries, scope and outstanding review |

## LL-001 — Client-specific GitHub routing
Observed Nov30: installed Windows client repeatedly routed mutations toward Work while reads worked; switching Instant did not help. Same account desktop browser successfully merged a reviewed PR; Android previously supported direct development. Root cause unknown, not proven permanent restriction. Use available authorized client; never bypass permissions or merge merely for testing. Retest on meaningful change. [Detailed study](toolkit/CHATGPT_CLIENT_COMPATIBILITY_2026-11-30.md) and [merge receipt](https://github.com/EdenP-Development/Eden-Comms/commit/30cee6e81cf8713bf5b1ad15056e0df90b8248a6). Applicable to every repository.

## LL-002 — Archive search false negatives
Grid Hunt handoff reports ordinary filename and parent-filter searches returned no results; exact authorized Tabletop Strategy folder paginated listing located all six masters and original runtime ZIP. Complete raw retrieval independently matched ZIP SHA-256 e8f5c886cedb81881d23a4a8075ed33aa803ff9be77ffa2d58bc276099875fcd, CRC and six member hashes. Search failure did not establish deletion. Reuse exact folder inventory and original receipt, not new uploads or regeneration. No private locators in public Git. [Product receipt](https://github.com/EdenP-Development/GridMates-Grid-Hunt/blob/55ad12b89eea1579e97037e8411ad6bba42a091a/docs/CURRENT_DEVELOPMENT_HANDOFF.md), [audio library](audio/gridmates/library/v0.1/README.md), [recovery standard](DISASTER_RECOVERY.md). Applicable to art, audio, APK and other private archives.

## LL-003 — Music restarts during app startup
Sudoku owner reported restart on startup; isolated continuity workflow [47593863375](https://github.com/EdenP-Development/SudokuTogether/actions/runs/47593863375) passed at feb82ad0 after earlier [failure](https://github.com/EdenP-Development/SudokuTogether/actions/runs/47593250720). Exact root cause and device resolution not established in this index. Do not represent a green isolated run as a shipped fix. Inspect actual patch and logs before reuse. Existing [GridMates lifecycle standard](audio/gridmates/README.md) recommends single root playback owner, same-track deduplication, startup/foreground gates and stale callback rejection; these are diagnostic leads, not confirmed cause. [Issue 129](https://github.com/EdenP-Development/SudokuTogether/issues/129). Applicable to Android and other music-enabled products.

## LL-004 — Upgrade identity and save protection
Before a persistent Android update, compare exact installed and candidate application ID, signer and versionCode; preserve data and back up where possible. Do not uninstall, clear data, replace keys, or substitute disposable QA signing to bypass an upgrade failure. Test actual compatible install-over and inspect saved records. [Signing management](SIGNING_KEY_MANAGEMENT.md), [save preservation](SAVE_PRESERVATION.md), [release policy](RELEASE_POLICY.md). Word Search handoff documents verified 126→127 install-over; [receipt](https://github.com/EdenP-Development/GridMates-Word-Search/blob/252b78488ab502626d6ab1453ac104fba6d59055/CONTINUE_HERE.md). This is a prevention/diagnostic recipe, not a claim every signer issue is resolved.

## LL-005 — Green source-only build is not a complete audio build
Grid Hunt QA763 source-only baseline is green, but positive private soundtrack import and signed integrated acceptance remain separate. Canonical archive inventory includes six audio members and receipt/conversion files. Crossroads handoff explicitly distinguishes unsigned source validation from soundtrack-equipped signed candidate. Use exact manifest, trusted delivery, fail-closed production packaging, APK member/hash inspection and physical listening. Do not weaken missing-asset gates or label reduced-scope APK as cumulative owner build. [Grid Hunt receipt](https://github.com/EdenP-Development/GridMates-Grid-Hunt/blob/55ad12b89eea1579e97037e8411ad6bba42a091a/docs/CURRENT_DEVELOPMENT_HANDOFF.md), [Crossroads receipt](https://github.com/EdenP-Development/GridMates-Crossroads/blob/6b14b1e086a8a95e5b14d45a771381d98017610c/docs/CROSSROADS_CURRENT_HANDOFF.md), [EDT-09](toolkit/edt-09/v0.4/README.md). Generalizes to artwork and other required assets.

## LL-006 — Silent audio and startup activation
Sector Rebound correction candidate passed [integrated Android QA](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/47598288325) and [movement QA](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/47598288323); actual audible mix and physical acceptance remain open. Potential diagnostic sequence: separate asset presence/decode, browser user activation, native foreground/focus readiness, media preparation, channel gain/mute and device output. Compare test cue with gameplay cue and record real device results. No confirmed cause or universal solution asserted. [Standalone audio reference](audio/standalone-games/README.md). Keep preferences and gameplay intact while investigating.

## LL-007 — Mocked embed acceptance versus actual provider behavior
PORT-46 preview passed fixture tests and owner rendering acceptance. Actual noninteractive browser observation recorded 52 external requests and two Ko-fi local storage entries, no observed cookies. Fixture results did not establish provider privacy behavior. Use real fresh browser observation and keep provider, first-party and mocked evidence distinct; record limitations, do not assume no cookies means no storage. Browser script attempts initially failed syntax/rate limits; page-bound Playwright script later succeeded. See [website handoff](website/CONTINUE_HERE.md), PORT-46E.6. Owner selected direct panel with disclosure; legal applicability and consent uncertainty remain documented, not a generally reusable compliance solution.

## LL-008 — Security evidence scope
Eden Comms frozen 10159 handoff records dependency coordinate screening, class reconciliation, native hashes and restored evidence archives; zero OSV matches did not establish exhaustive security clearance. Physical 0/54 and independent review remained open at inspection. Use exact package inventory, dependency versions, native/DEX reconciliation, scoped scans and independent acceptance where risk warrants. Do not copy security-sensitive implementation or weaken product charter. [Product handoff](https://github.com/EdenP-Development/Eden-Comms/blob/feat/ec-r01c6-session-capabilities/CONTINUE_HERE.md), [asset licensing](ASSET_LICENSING.md). Adapt proportionately to other products.

## Portfolio-wide operating practice — owner direction (2026-12-06)

Every project, including the website, maintains reusable troubleshooting knowledge as part of normal work. At discovery of a material recurring issue, record a short provisional entry or link an existing lesson; after testing, update that entry with the actual result. At a normal handoff or milestone, ensure any reusable new issue, fix, failed approach, workaround or prevention lesson has a sanitized entry in this hub. The active project owns the update; do not wait for another portfolio audit. Search before debugging and deduplicate by symptom, cause and platform. Local journals remain the detailed evidence source; link rather than duplicate. If the hub cannot be updated, note the pending lesson in the product handoff and synchronize at the next available authorized opportunity. Private implementation details and locators stay private; public entries contain only safe general lessons. No logging of every trivial defect, no new automation, no mandatory separate report or release gate.

## Operating rule — learn once, apply everywhere
When debugging a material or potentially recurring issue, search this index, relevant toolkit guide and product handoff before reinventing a solution. After resolution, add or update a short entry only if it would save future work. Link original evidence rather than duplicate long logs. Record symptoms, scope/version, confirmed versus suspected cause, failed attempts when known, working fix/workaround, actual validation, remaining limitations and prevention. Preserve historical fixes and mark superseded entries. Do not require an entry for every typo or transient CI failure. Keep private project internals, customer records, credentials and private archive locators in authorized contexts. Do not treat a workaround as permanent platform policy. No new automation, database, mandatory report or release gate.

### Entry format
- ID/title and searchable symptoms:
- Product/platform/version and date:
- Status: verified fix / verified workaround / candidate / unresolved / superseded:
- Cause (confirmed or suspected):
- Attempts and results:
- Resolution or next diagnostic step:
- Evidence and limitations:
- Prevention and other applicable products:
