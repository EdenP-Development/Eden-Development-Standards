# Release checklist

## EPS independent marketplace direction (2026-12-14)
Owner selected Uptodown as preferred initial EPS public distribution channel. See [EPS Uptodown publishing playbook](EPS_UPTODOWN_PUBLISHING_GUIDE.md) for verified source register, profile, asset specifications, submission, version control, review, maintenance and outstanding checks. Planning only; no account, pricing, licensing or release authorization. Existing product/security/signing gates and Spudacus itch distribution remain unchanged.

## Storefront pilot lessons — 2026-12-05 (submission checkpoint)
First marketplace pilot: GridMates: Sudoku Beta 4 Build35 successfully submitted to Amazon at 15:40 PST Dec 5; Amazon estimates go-live before 16:00 PST Dec 10. Approval and public listing not yet verified. Evidence: SUDOKU_AMAZON_SCOUT.md B4-AMZ-06. Treat this as operational learning, not evidence of legal compliance or platform acceptance.
- Freeze one exact signed candidate; record package, version, signer, source, hash, artifact expiry and archive recovery. Never rebuild to fix a console-only validation issue. Preserve existing installs and save backups; same-channel continuity matters, cross-store migration only if explicitly in scope.
- Prepare reusable assets and accurate listing copy, developer/brand identity, support and privacy contacts, product-specific public policy with data/permission tables, retention and peer disclosures, rights provenance, reviewer instructions and physical test evidence before upload. Use actual screenshots and disclose absent features accurately.
- Distinguish draft, upload, automatic device eligibility, physical test, submission, approval, live listing and store-installed verification. Record each independently. A public beta is not a staged percentage rollout.
- Check actual required fields, autosave and validation errors before changing code. Save or re-open the release as needed, compare displayed state with persisted fields, try another browser if needed, escalate reproducible errors with sanitized evidence. Do not guess the root cause.
- Retain rejection/reviewer feedback verbatim in authorized private evidence, public-safe reason and linked issue in product handoff; reproduce, fix only the implicated issue, repeat affected QA, pin replacement artifact and resubmission result. Preserve original receipt. On approval verify real listing, supported devices, installed version, clean launch, core gameplay, saves, offline and nearby behavior as applicable, policy/support links, and only then mark channel live. Record after-action lessons with actual results. No private console IDs, personal contact details or credentials in public Git.


For distributed updates and first persistent distribution, follow [App update and continuity procedure](APP_UPDATE_PROCEDURE.md) for update delivery, increasing version reservation, exact previous APK install-over and product-specific sensitive-data recovery. Keep this checklist as the evidence gate.

Before first persistent test distribution, complete the new-project signing gate in SIGNING_KEY_MANAGEMENT.md: record channel identity, verify dedicated Android internal signer and independent encrypted recovery, confirm selected-repository secret scope, and retain the signed artifact and receipt. Disposable CI fixtures remain distinct from persistent testing. Production approval remains separate.

- [ ] Identify channel, previous accepted APK, package, signer and version.
- [ ] Verify private custody and independent recovery copy.
- [ ] Pin exact reviewed source commit and run original signer preflight.
- [ ] Run relevant unit, UI, lint and gameplay tests; document deferred checks.
- [ ] Verify release APK package, signer, increasing version, hash and permissions.
- [ ] Verify actual install-over and save preservation using backed-up noncritical data.
- [ ] Verify export/restore when supported.
- [ ] Review product, series and creator attribution against BRAND_IDENTITY.md; record visual approval or deferral.
- [ ] Review player-facing copy, screenshots, privacy and applicable disclosures.
- [ ] Obtain explicit owner approval for publication.
- [ ] Archive exact APK and receipt; verify downloadable bytes.
- [ ] Update registry and project handoff with evidence and outstanding risks.

## PORT-10 — Master release verification procedure (2026-11-26)
Apply the existing checklist above, RELEASE_POLICY.md, SAVE_PRESERVATION.md and DISASTER_RECOVERY.md. This is an evidence workflow, not automatic release authorization or a replacement for project CI. Use the existing commercial/Play receipts when applicable.

| Stage | Required evidence | Stop condition |
| --- | --- | --- |
| Scope | Named product/channel, exact candidate source, previous accepted artifact, advertised scope and intended platform | Unknown baseline for an update or ambiguous identity |
| Automated QA | Exact-head build, unit tests, lint, relevant runtime/UI/asset checks; record executed vs compiled tests | Required checks fail or are missing |
| Signing | Owner recovery status, trusted original signer preflight, exact signed artifact hash, package/certificate/version, permissions | Wrong identity, unverified required custody, missing hash or non-increasing update version |
| Upgrade | Actual prior distributed APK to exact candidate on controlled device with backed-up synthetic/noncritical progress; cold launch, save/profile/reward/settings and supported export/restore checks | Data loss, incompatible signature, destructive workaround or missing mandatory evidence |
| Physical | Named build/device/OS, actual core workflows, accessibility, offline and two-device tests where relevant | Critical defects or unaccepted mandatory checks |
| Readiness | Exact inventory rights and privacy, platform/audience declarations, support route, honest listing, applicable security gates | Unresolved mandatory rights/security/privacy/release blocker |
| Authorization | Explicit owner decision for exact artifact and channel | No approval |
| Archive/publication | Preserve exact bytes and receipt; approved distribution only; verify downloaded bytes and update handoff/registry | Missing durable archive or unexpected distributed bytes |

For first releases, explicitly record no previous distributed baseline; test clean install and appropriate same-channel upgrade rehearsal, not a fictional prior release. A QA or unsigned candidate is never promoted merely by passing tests. Record each gate as passed, failed, pending, not applicable (reason), or owner-accepted low-risk deferral (scope/reason/date). Critical security, data-loss, identity and rights requirements are not waived by a numeric score or unrelated test pass. New candidate bytes/source invalidate affected evidence; keep prior receipts.

### Technical release receipt (fill once per candidate; link from project handoff)
- Product, channel, candidate source SHA, build workflow/run/job, build scope (debug/unsigned/signed), versionCode/name, package, certificate SHA-256 and exact APK SHA-256.
- Previous accepted source/package/certificate/version/APK hash and archive reference (or first-release rationale); ZIP and APK hashes distinct.
- Owner recovery evidence date/status only; no keys, paths, passwords or secret values.
- Automated check results and links; distinguish compile, mocked/JVM, executed emulator, physical owner feedback and independent review.
- Upgrade: exact old/new hashes, device/OS, fixture categories, pre/post observations, cold-launch and export/restore results, failures and limits. No uninstall/clear workaround.
- Rights/data/storefront/security receipts, known defects, permitted deferrals, owner acceptance for exact artifact, durable archive verification, publication/download receipt and next handoff. Keep private material in access-controlled records. Commercial and Play receipts extend this record rather than duplicate it.

### Existing tooling and bounded adoption
EDT-02 v0.2 (toolkit/edt-02/v0.2/README.md) verifies two independently recorded APK hashes, expected package, single signer and increasing ordinary versionCode using trusted aapt/apksigner. Scope: ordinary monolithic APKs; split/major-version detection incomplete. No device or save access in preflight. Synthetic emulator fixture is hardcoded com.example.edtfixture; never pass product APKs to it or run it on a personal device. Fifteen mocked tests previously recorded; real SDK/emulator workflow .github/workflows/edt-02-preflight.yml remains unverified. Current connector commit-run lookup returned no PR-triggered runs; does not establish failure or success. No workflow dispatch available through inspected connector actions. Next obtain actual run ID from Actions (manual dispatch if owner chooses) and verify both jobs before toolkit acceptance. Product-specific CI remains authoritative for real save schemas; use Word Search signed 125→126 evidence as documentary reference, not as an EDT-02 execution. Sudoku Beta 3 proposed first practical release receipt pilot when exact signed candidate and accepted baseline bytes exist; no signing or release authorized here.

## PORT-22D — Durable archive gate (2026-11-30)

Apply the detailed procedure in [Disaster recovery](DISASTER_RECOVERY.md#port-22d--durable-artifact-preservation-standard-2026-11-30) and the [artifact recovery receipt](templates/ARTIFACT_RECOVERY_RECEIPT.md) at candidate freeze and before distribution.

- [ ] Exact original candidate, prior compatible distributed baseline (or first-release rationale), selected QA evidence and source/build references identified.
- [ ] Actual artifact expiration and provider digest recorded when available; original archive SHA-256, size and integrity checked; internal APK/browser package hash compared to independent recorded evidence where available.
- [ ] Independent authorized storage confirmed, with sharing reviewed; full retrieval SHA-256 and archive integrity independently checked.
- [ ] Public-safe receipt and registry/handoff readback completed; private locator held separately.
- [ ] Signing-key recovery, actual APK signature verification, physical upgrade, rights/security and owner publication approval separately satisfied as applicable; no inference from archive pass.

Missing durable recovery of required release bytes blocks distribution under the existing policy. Internal QA may continue with documented gaps; no automatic publication, credential changes or cleanup.

## Owner delivery accessibility — 2026-12-05

For every cumulative owner APK delivery, record a verified authenticated mobile-accessible download URL in the project handoff alongside the exact source, version, signer, APK hash, archive and receipt. Confirm the linked bytes match the original artifact through authorized retrieval; do not substitute a rebuild, public sharing or expiring local-only path. Maintain independent recovery under PORT-22D. Record owner feedback with its actual scope; a general successful playtest is not proof of every physical test or public authorization. Prefer ChatGPT Work for integrated project execution and selectively use local tools where necessary; all tools must leave durable GitHub continuity. This supplements existing release gates and does not authorize any publication.

## Multi-store release closeout (applicable channels only)
For each owner-approved public release, identify the active distribution channels and editions from the product record. Prepare a single release manifest/package with applicable exact tested APK/AAB artifacts, source SHA, version/package/signer/checksum receipts, shared release notes and channel-specific metadata or upload instructions. Reuse identical accepted APK bytes where permitted; record distinct artifacts when required. Explicitly list itch.io, Amazon Appstore and Google Play as applicable, not applicable or deferred with reason; include both demo and full editions where actually offered. For each applicable channel/edition track artifact ready, owner upload/submission, review pending, published, and actual download/update verification. At release handoff explicitly remind owner of every outstanding upload and approval; carry unresolved items in CONTINUE_HERE.md and subsequent release/status summaries until verified or explicitly deferred. Never count submission as publication. No automatic storefront mutation. Avoid requiring new builds for metadata-only changes; do not distribute every internal build. Preserve existing save/signing gates and owner approval. Use existing monitoring/reminder tasks when appropriate; do not create a standing calendar cadence or duplicate tasks solely because a store exists.
