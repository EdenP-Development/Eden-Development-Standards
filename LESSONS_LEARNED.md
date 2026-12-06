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

| LL-009 | Malformed or oversized save; unsafe startup normalization | Candidate protections; historical runtime gate passed, individual scope limited | Strict decode, symmetric size bounds, preserve originals |
| LL-010 | Restore marker remains; repeated backup operation | Candidate protection; compile/build evidence | Block new export/restore until recovery |
| LL-011 | Duplicate completions; history trimming loses rewards | Verified JVM regression; bounded retention | Deduplicate statistics, separate earned ledger |
| LL-012 | Invalid achievement duration; wrong cosmetic slot | Verified automated corrections | Filter positive durations; validate category and ownership |
| LL-013 | Queued cosmetic updates stale; restored name differs from normalized name | Candidate guards; automated compile evidence | Check current state and persist migration transactionally |
| LL-014 | Transient input mode persists into rematch or resets on reconnect | Verified focused emulator tests | Compare session ID and epoch |
| LL-015 | Narrow layout squeezes controls; accessibility change breaks test selectors | Verified build; device acceptance separate | Calculate available width, use semantic selectors |
| LL-016 | Expired workspace; emulator dialog race; stale screenshot | Verified historical recovery | Preserve exact source and artifacts, verify real target state |

| LL-017 | Crash between page completion and progress award | Source-only historical design | Persist solved session before award; recover idempotently |
| LL-018 | Hints exhausted despite many unsolved words; save error mislabeled | Verified build and unit tests; native execution pending in receipt | Bound hints by target; distinguish error states |
| LL-019 | Illustrated object floats or duplicate decoration appears | Verified source CI; corrected handset review pending | Inspect asset composition; preserve hit regions |
| LL-020 | Pan/pinch jerks or selects tile unintentionally | Candidate fix; historical build verified | Unified gesture recognizer and current camera state |
| LL-021 | Valid experimental completion cannot export because official count is zero | Source-identified bug and correction; later QA build evidence | Scope invariants to rules identity |
| LL-022 | Install-over passes but real in-progress match may not resume | Verified emulator procedure | Exercise old APK gameplay then upgrade and resume |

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

## LL-009 — Malformed or oversized save; unsafe startup normalization
STAB-05.01–04 records strict UTF-8 4cf6180, symmetric 64 MiB encoded read/write limit 8a38359, preflight both copies and restored payload, and startup normalization guard 637bcf3. Malformed identity bytes must not be replaced silently; fail closed and retain original bytes. Preflighting arrays increases peak memory; no stress benchmark. Historical quality/unsigned runs passed for subsets; STAB-06.02 reports save emulator gate 45957495632 passed, individual counts not inspected. Do not infer every interruption or physical case passed. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-05-SAVE-INTEGRITY-HANDOFF.md

## LL-010 — Restore marker remains; repeated backup operation
STAB-05.03 records 57c8fa9 rejecting new export/restore while pending or committed marker exists; 812be3f tests retained committed marker, unchanged bytes/settings, cleanup without rolling back successful restore. Quality/unsigned evidence recorded; marker deletion durability and storage exhaustion remain separate. Preserve journal and commit evidence rather than overwrite it. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-05-SAVE-INTEGRITY-HANDOFF.md

## LL-011 — Duplicate completions; history trimming loses rewards
STAB-05.05–06: fbad349 counts distinct IDs without rewriting history; 3d51276 tests Solo/Co-op/Versus duplicates, quality gate 45953188719 passed. Existing earned ledgers survive record trimming by design; 069cf9f compiled retention fixture, individual execution not established there. Retained 10,000 records bound historical deduplication; evicted LAN IDs are not protected by record lookup. Do not claim lifetime counts or infinite replay protection. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-05-SAVE-INTEGRITY-HANDOFF.md

## LL-012 — Invalid achievement duration; wrong cosmetic slot
STAB-06.01–02: 5f11a01 selects fastest positive duration, aa1f94a tests zero and exact boundary, quality 45957993381 passed. 7f50d82 validates category as well as ownership, 85c84e7 wrong-slot fallback regression, quality 45958911100 passed. Preserve valid owned selections and IDs. Physical presentation separate. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-06-REWARD-INTEGRITY-HANDOFF.md

## LL-013 — Queued cosmetic updates stale; restored name differs from normalized name
STAB-06.05–06: 39f4389 checks current appearance and room generation before queued send, best-effort not serialized network writes; two-device proof open. a3d7565 writes normalized name within restore transaction rather than post-commit startup migration, 78b2490 updates tests; quality 45961458971 passed, instrumentation execution pending at that checkpoint. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-06-REWARD-INTEGRITY-HANDOFF.md

## LL-014 — Transient input mode persists into rematch or resets on reconnect
New round resets selection, partner selection, pending operation and Notes only when prior board absent, session changed or epoch changed. Same-round updates preserve state; no persisted note/history mutation. 13/13 focused API36 tests passed in 44162194038; two-phone LAN pending. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/BETA12_LAN_ROUND_INPUT_MODE_QA.md

## LL-015 — Narrow layout squeezes controls; accessibility change breaks test selectors
STAB-04.08: five 48dp keys + four 6dp gaps need 264dp; three columns below threshold, split toolbar below 210dp; quality 45947701258 passed. More rows cost height. STAB-04.10–13: update obsolete Hint text selectors to content description; restore board glyph semantics when clearing them threatened GetTextLayoutResult diagnostics. Preserve action semantics and test tags, verify actual bounds and TalkBack before declaring accessibility. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/STAB-04-ACCESSIBILITY-HANDOFF.md

## LL-016 — Expired workspace; emulator dialog race; stale screenshot
V0.11B recovery: lost transient logs and APK, recovered exact source, rebuilt different bytes and verified independently; 103 JVM and 46 unique native cases accepted. Compose test clock orchestration: auto-advance resolve/display, pause around production IO, deliver frame on Main. Material3 1.3.2 Back may collapse sheet instead of dismissing; use Dismiss semantics and wait for removal. Capture requires unobstructed target window/title and rendered input dock, not just resume. Unsupported downgrade fixture rejected newer JSON; use actual old-version seed then forward upgrade. Do not clear user data or count repeated captures twice. Historical evidence, not current rerun. https://github.com/EdenP-Development/SudokuTogether/blob/b072fffdeb0d1630b2a83f805ca64f6ce965267d/docs/V0.11B_RECOVERY_LOG.md

## LL-017 — Crash between page completion and progress award
Word Search WS-11D2A keeps immutable book/page/puzzle/hash identity and partial found/hint/time state in a separate GMWS journal. Save fully solved session, commit GMWB completion, delete session only after success; repeated finalize/recovery safe by design. This is not cross-file atomicity. Reject unknown content/hash and blocked corrupt journals; no Solo schema mutation. Historical source-only checkpoint, no device execution established in that record. Applicable to chapter/quest/award workflows. [Record](https://github.com/EdenP-Development/GridMates-Word-Search/blob/815d8dddfcf895ea0b5cb45cf19584409ec1e66a/docs/WS11D2A_BOOK_SESSIONS_AND_CRASH_RECOVERY_2026-11-08.md).

## LL-018 — Hints exhausted despite many unsolved words; save error mislabeled
WS-14I owner observed 20×20 page at 0/24 showing no hints. Prior quota four total hint stages, and null from failed save shared same message. Removed arbitrary page quota; three persisted stages per unfound target, intrinsically bounded by target count, no auto-found award. Distinguish fully hinted, blocked/save failure and temporary unavailability; persist before success. Android 42664221672 and isolation 42664221664 passed at 3a3d0bc; native gesture test compiled only. [Receipt](https://github.com/EdenP-Development/GridMates-Word-Search/blob/815d8dddfcf895ea0b5cb45cf19584409ec1e66a/docs/devlog/2026-11-09_WS14I_HINT_RELIABILITY_AND_20X20_TRACE_TEST_RECEIPT.md).

## LL-019 — Illustrated object floats or duplicate decoration appears
WS-16G5 owner screenshots showed hovering book covers and duplicated spine already painted into PNG. Commit 22882862 lifts decorative shelf 6dp and removes redundant spine drawing without modifying cover size, semantics or hit region. Runs 42746766977 and 42746767151 passed. Independently compared two APKs from workflows: different outer hashes but all extracted paths/bytes identical; do not equate internal parity with exact APK identity. Release excluded unapproved QA art. Corrected physical acceptance not established in record. [Receipt](https://github.com/EdenP-Development/GridMates-Word-Search/blob/815d8dddfcf895ea0b5cb45cf19584409ec1e66a/docs/devlog/2026-11-09_WS16G5_HANDSET_REVIEW_AND_COMPOSITION_FIX.md).

## LL-020 — Pan/pinch jerks or selects tile unintentionally
Grid Hunt QA4 owner reported unreliable drag/zoom; exact device cause not proven. QA6 source 79bb940 replaces competing detectors with awaitEachGesture; touch slop, suppress tap after any two-finger sequence, rememberUpdatedState for latest callbacks/camera, synchronous per-gesture camera avoiding recomposition lag. Separate coordinate rails and keep Fit/zoom alternatives. Run 45036299405 passed JVM/build; physical gesture test not run in receipt. Historical ephemeral debug signer warning is not current upgrade guidance: follow LL-004, never uninstall user data to bypass signer mismatch. [Receipt](https://github.com/EdenP-Development/GridMates-Grid-Hunt/blob/e2bac536c497bddb6fb4d115529a6148108e2188/docs/qa/GH01_QA_RUN_6_GESTURE_FIX.md).

## LL-021 — Valid experimental completion cannot export because official count is zero
Crossroads SAVE-78: Lab matches intentionally excluded from official wins/completed; codec required completed>0 for all finished matches, preventing valid backup. Require matching completion receipt/time for every finished match, positive official count only for original rules. Never fabricate stats or alter format to satisfy verifier. Authored 144 synthetic cross-version replay stress cases; record's exact-head checklist incomplete, do not claim all 144 executed from that record alone. QA-79 identifies passing separately built SAVE-78 artifact. [SAVE-78](https://github.com/EdenP-Development/GridMates-Crossroads/blob/53366fefc837128229158fc5f4a9e5ef6ebad55e/docs/SAVE_78_CROSS_VERSION_RECOVERY_STRESS_QA.md).

## LL-022 — Install-over passes but real in-progress match may not resume
Crossroads QA-79 exact QA1607→1613 artifacts: verify both actual hashes, package, version and QA signer; seed controlled stats, use actual Start Race/Roll, force-stop and require nonempty persisted action log. adb install -r, compare checkpoint bytes and stats, relaunch and require real game HUD. Run 45031430316 passed API35; 7 completed/3 wins, one saved action, resumed_in_game=true. Earlier failures involved UIAutomator coordinate parsing/system fullscreen Got it overlay. Correct harness, do not replace runtime acceptance with static XML. Physical and rare states separate; test-only signer not production. [Receipt](https://github.com/EdenP-Development/GridMates-Crossroads/blob/53366fefc837128229158fc5f4a9e5ef6ebad55e/docs/QA_79_REAL_APK_INSTALL_OVER_RECOVERY.md).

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
