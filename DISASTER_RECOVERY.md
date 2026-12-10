# PORT-48C.2 — Priority archive recovery (2026-12-08)

Six original archives independently retrieved from existing authorized private storage and checked with full SHA-256 and ZIP CRC. Four already existed; only two Grid Hunt archives were newly copied from original Actions artifacts and independently retrieved. All six storage objects reported unshared. Registry reconciliation: commit 0b1cc7052c22ad85b049a94773d3d1382d9dcdb1.

| Product | Archive scope | Recovery evidence |
| --- | --- | --- |
| Word Search 127 | sealed owner APK archive and verification ZIP | Both match original GitHub provider SHA-256 and CRC; verification receipt matches registry package, signer and APK hash, historical 126→127 emulator pass. Sealed inner APK not decrypted. |
| Grid Hunt QA763 | original QA APK and save upgrade evidence | Both match GitHub provider SHA-256 and CRC after private transfer/retrieval; actual inner APK hash matches receipt, code 10763; recovered emulator result records 11 exact preference maps preserved. Public test-only signer; source-only soundtrack scope. |
| Crossroads 3004 | original signed owner candidate | Drive digest and CRC match, actual APK hash matches embedded receipt, source and recorded certificate reconciled. Original GitHub provider digest unavailable; owner_accepted=false, install_over_tested=false. |
| Inventory 100003 | original signed internal candidate | GitHub provider digest and CRC match; actual APK hash matches embedded receipt, recorded source/package/version/certificate reconciled. Physical acceptance open. |

No new signing, fresh apksigner verification, physical execution, public distribution or key custody verification. Existing historical archives retained. Private locators omitted. Recovery of sealed bytes is distinct from verifying decryptability. See APP_REGISTRY.json for exact fingerprints. No rebuilds or duplicate copies requested.

---

# Disaster recovery

## PORT-22D / B4-ITCH-01 — Build35 durable recovery verified (2026-12-05)
Original GitHub run 47299058940 artifacts 15823859693 (signed owner ZIP, 55446999 bytes, SHA256 30e819938d568d6e99aad6304ebeb663775225f83410dc833c5aa66321795497) and 15824213983 (audit ZIP, 710110 bytes, SHA256 688e01bbda6ee271d87ba516b8ba9e9606af486693410085ef27f0f9c106ac5d) retrieved, uploaded to existing owner-controlled My Drive QA archive, independently fetched in full, rehashed and ZIP CRC checked. Original and Drive copies match provider digests; inner signed APK 56105620 bytes SHA256 99dcd2c59c5712b06a24ed312af7c85ff587d54cfe5a2f8f0739858f94c88f39 matches recorded candidate. Recovery verified for these exact bytes; private locators omitted. No sharing changes; access metadata not independently inspected in this checkpoint. No fresh Android SDK signature inspection or private key recovery implied. Source 3a4cc4f1f76956a8614cc41e09050dd4b4a077e2 remains frozen. Transfer lesson: use the actual file_id returned by GitHub artifact download as Drive upload_file file_uri, rather than serializing the connector reference object or passing temporary download URL. Then fetch Drive raw with include_base64=false, hash full retrieved bytes in trusted runtime and inspect ZIP CRC. Never report recovery verified solely from upload success. Next itch release gate: remaining component attribution review. Amazon approval pending; no storefront changes.


## PORT-14A — Sudoku archive availability confirmed (2026-11-28)
Re-read live Actions artifact metadata: all three are expired=false. [Beta 2 ZIP](https://github.com/EdenP-Development/SudokuTogether/actions/runs/45487842212/artifacts/14962779795), 29144606 bytes, SHA256 0dc6b20ac75db841f5b2fd407e4991111764301d6f9f28faead74c01afd9b432, expires Dec 8 21:12:14 UTC; [Beta 3 signed owner-playtest ZIP](https://github.com/EdenP-Development/SudokuTogether/actions/runs/46129668921/artifacts/15257039340), 54127686 bytes, SHA256 1e3974955392b8c04e3a9649a539e3b693a2cde4a9b4f83d844e4f875567b0f4, expires Dec 12 09:23:59 UTC; [Beta 3 audit ZIP](https://github.com/EdenP-Development/SudokuTogether/actions/runs/46129668921/artifacts/15257422200), 170334 bytes, SHA256 915d433ca4cb6db964f392f164ae24765139ed032c3161277713a6acce9e2ba3, expires Dec 12 09:24:01 UTC. Beta3 source b61d46477c0d8e9a8ac38be349594153393f6d7f. These are service-reported ZIP digests, not new byte checks. Owner given direct download links; independent storage unconfirmed, no download or transfer performed here. Do not duplicate copies or store keys/private archives in public Git. Keep separate public distribution and owner acceptance evidence. No APP_REGISTRY channel promotion. Next confirm owner archive when convenient before expiry; continue product work in parallel.

## PORT-14 — Practical release preservation priority (2026-11-28)
Current Sudoku Beta 4 gameplay branch and Amazon scout are independent workstreams; see SUDOKU_AMAZON_SCOUT.md and product handoff. Scout records signed Beta 3 code32 verification and owner update success; owner-playtest artifact 15257039340 expires 2026-12-12T09:23:59Z and audit artifact 15257422200 expires 2026-12-12T09:24:01Z. Earlier product handoff records historical Beta 2 artifact 14962779795 expiration 2026-12-08T21:12:14Z. Confirm current service metadata and existing independent owner archive before retrieval; preserve exact accepted bytes and receipts in authorized private storage, not public Git. No claim of lost data, completed backup or independently verified itch download. Do not duplicate scout or gameplay work; next practical owner action is archive confirmation and original key recovery status. Website remains in maintenance; no new infrastructure planned.

## Lost or unavailable signing material
Stop distribution, preserve installed games and old APKs. Check original build receipts, owner-controlled encrypted backups, password manager and GitHub secret availability (names only). Run original certificate preflight after authorized restoration. Never expose key contents, brute force passwords or generate a substitute for an in-place update. A missing Actions secret is not proof the original key is lost.

If recovery fails, document the limitation and evaluate a separate-package migration with portable saves; owner approval required. If a key is exposed, stop signing/distribution and assess platform-specific rotation/recovery; do not assume deleting a Git commit revokes exposure.

## Lost chat or build environment
Read project handoff, latest registry, active PR/issue, source SHA and live CI. Do not assume prior sandbox files exist. Restore from durable artifacts and owner-controlled vault. Verify identity before building.

## Recovery drill
Before first persistent Android test distribution, verify primary and independent encrypted recovery copies and private-key operation as specified in SIGNING_KEY_MANAGEMENT.md; record only public-safe status/evidence. Apply equivalent platform-specific recovery requirements where signing or publisher credentials are needed. Existing identities remain unchanged.
Owner privately verifies backup opens, original certificate matches registry and independent copy is recoverable. Record only status/date in public registry. Repeat before major releases and after storage changes.

## PORT-09 — Owner recovery readiness checkpoint (2026-11-26)
Use existing SIGNING_KEY_MANAGEMENT.md, APP_REGISTRY.json and RELEASE_CHECKLIST.md; this is a practical extension, not a new signing policy. Registry inspected at blob aaeb7d40e3b7b9e4dacd9997bf5961f8d8dced4d. Six active products reviewed; no independently recoverable private signer backup confirmed from the inspected records. Unconfirmed is not lost.

| Priority / channel | Current evidence | Required owner action |
| --- | --- | --- |
| P0 Sudoku public Beta 2 successor v31 | Organization signing verified; public release owner-reported; registry APK hash missing | Verify two independent encrypted copies, original certificate and exact accepted APK archive; independently verify public download |
| P0 Word Search beta v126 | Signed APK and pinned certificate recorded; owner playtest scope | Recover both private copies and preserve exact signed candidate and receipt; do not mark public |
| P0 Eden Comms internal v10036 | Private signer and APK recorded; internal only | Recover both copies and exact signed archive privately; security gates unchanged |
| P1 Grid Hunt beta | Signed proof v10302, unpublished | Verify backup recovery before distributing; preserve proof separately from QA |
| P1 Sector Rebound | Private beta signing proof reported; channel reconciliation needed; historical production encrypted backup exposure recorded | Reconcile actual beta certificate/package privately; assess historical exposure separately, no automatic rotation or use of historical blob |
| P1 Crossroads | Production signer unverified; QA public test only | Locate existing intended channel and evidence before provisioning any new key |
| Historical Sudoku Beta 1 | Original signer unresolved | Preserve existing installs/APK and migration evidence; no replacement key for same package |

Public/ephemeral QA keys are not confidential production identities. Do not promote them. No channel records changed in this checkpoint.

### Owner-controlled recovery drill
1. In a trusted local environment, locate existing primary encrypted keystore and independent recovery copy. Use existing vault and password manager, not a new duplicate cloud archive. Ensure access recovery does not depend on the same single device/account.
2. Restore each copy separately to a temporary private directory; verify readable original key entry and certificate SHA-256 against exact channel registry. A matching public certificate alone does not prove possession of the private key: confirm private-key operation using a harmless local signing fixture or approved isolated preflight. Never publish the fixture.
3. Verify the exact accepted APK or candidate with apksigner/aapt and SHA-256, match package, certificate and version to receipt; archive original bytes, source commit, build instructions, dependency/SDK versions and test evidence. Do not substitute a rebuild for the accepted bytes. Distinguish ZIP hash from APK hash.
4. Reopen the independent archive, verify byte hashes and recovery instructions; keep private rights receipts, master assets and player data separate from public metadata. Actions artifacts expire and secrets cannot be retrieved as backups. Prioritize expiring accepted/review artifacts; no automatic release download or upload.
5. Record only channel, date, primary/secondary recovery result, certificate match, private-key operation result, archive byte check, source ref, remaining blockers and owner confirmation in the public registry as appropriate. Private paths, aliases, passwords, recovery codes, key bytes and account details stay private. Clean temporary copies securely according to local storage policy; no secrets in command arguments or logs.
6. Repeat before major releases and after storage/account changes. If missing/mismatched, stop affected distribution; preserve installed data, investigate original recovery, require owner decision for migration. No uninstall workaround.

### Artifact triage
First preserve Sudoku public Beta 2 exact bytes (registry hash missing), Word Search v126 signed owner candidate and Eden Comms v10036 signed internal candidate, then current Grid Hunt and Sector Rebound consolidated QA and other accepted baselines. Check existing owner-controlled archives before retrieving artifacts; never duplicate unnecessarily. Record artifact expiry from actual service metadata if available, not guessed. Keep debug/QA/public channels distinctly labeled. No production publication or storage transfer authorized by this checkpoint.

Next PORT-10: unify release evidence and upgrade verification using existing release checklist and EDT-02, with actual SDK/emulator execution and a bounded consumer pilot where available. This checkpoint is documentary only: no backup recovery, APK download, signing, key transfer, new secrets, game changes or physical tests performed.

## Eden Comms recovery reconciliation — 2026-11-27
For current triage supersede historical internal v10036 with frozen internal 10049 and same-signer predecessor 10048. See [EC-B07 exact archive inventory](https://github.com/EdenP-Development/Eden-Comms/blob/main/docs/DURABLE_RECOVERY_ARCHIVE.md) and [EC-B08 physical matrix](https://github.com/EdenP-Development/Eden-Comms/blob/main/docs/TWO_PHONE_ACCEPTANCE_MATRIX.md). Visual evidence expires Nov 28, Preview Nov 29, private APKs Dec 3 (UTC; exact timestamps in inventory). Metadata only verified; durable copies, byte verification, independent signer recovery and physical 0/54 remain open. No other product triage or signing identity changed.

## PORT-22D — Durable artifact preservation standard (2026-11-30)

This prospective procedure extends the recovery drill above. Historical PORT-09/14 entries remain historical, not current custody assessments. APP_REGISTRY.json is the current per-product evidence index.

### Selection and retention
- Preserve every accepted distributed build, the current signed release candidate, the prior compatible upgrade baseline, and selected consolidated QA/security/maintenance milestones with material recovery value. Do not retain every disposable iteration.
- Record actual artifact expiry and prioritize irreplaceable accepted bytes before expiry. At candidate freeze, preserve immediately rather than waiting for publication; review outstanding expiry risks during normal project handoffs. Suggested operational warning threshold: seven days before expiry.
- Use existing authorized private storage for unreleased builds and sensitive evidence; an approved durable public release location may supplement, but not replace, independent recovery of accepted bytes. Do not alter sharing or publish without authorization.
- Check existing archives by SHA-256 before duplicating. Preserve historical distributed bytes; any later retirement of redundant internal archives requires owner approval and confirmation that no upgrade or incident evidence depends on them.

### Preservation and verification
1. Identify exact product/channel, source commit, version, package/signer if applicable, workflow/run/artifact, expiration and recorded provider digest. Label signed, unsigned, test-signed, browser or source-only accurately.
2. Retrieve original complete artifact; calculate SHA-256 and byte count, compare provider digest when available, check archive integrity/CRC, and compare embedded binary/package hashes to independently recorded receipts. Missing comparisons remain unverified. Never relabel a rebuild as recovered original bytes.
3. Preserve original archive, relevant QA/upgrade receipts, build instructions, dependency/toolchain references, and source revision. Preserve necessary original assets separately where appropriate. Do not include private keys, credentials, live player data or unnecessary personal information.
4. Upload to approved independent storage, inspect size and access/sharing metadata, retrieve the complete stored bytes independently, recalculate SHA-256 and verify archive integrity. An upload receipt or equal size alone is insufficient for verified recovery.
5. Record the result in APP_REGISTRY.json and the project handoff; verify registry readback. Use the receipt template at templates/ARTIFACT_RECOVERY_RECEIPT.md. Private locators remain outside public Git.
6. For Android, distinguish recorded CI identity from a fresh trusted apksigner/aapt inspection. Archive recovery never proves private-key recovery, physical upgrade compatibility, security clearance, rights clearance or release authorization.
7. If the artifact is unavailable or mismatched, record the failed check and preserve remaining source/evidence. Escalate accepted-build gaps to the owner; a newly built replacement is a distinct recovery point. Do not silently regenerate credentials or delete existing installs.

### Status vocabulary
- available: provider metadata only
- retrieved: original bytes obtained; verification may be incomplete
- stored: independent upload confirmed; recovery not yet verified
- recovery_verified: complete independent retrieval and required byte/integrity checks passed
- blocked: missing, inaccessible, mismatched or incomplete evidence; record reason
- source_only: source preserved or available as specified; no claim of recovered executable

Release approval and signer custody remain separately recorded gates under RELEASE_CHECKLIST.md and SIGNING_KEY_MANAGEMENT.md. The standard does not initiate uploads or recurring tasks by itself, and does not retrospectively certify historical archives.


## PORT-48C.2 — Independent archive inventory reconciliation (2026-12-10)
Direct listing of existing authorized QA storage found all four previously prioritized archives. Filename search returned no matches; direct folder listing resolved them. No duplicate upload needed. Provider metadata only, not fresh byte recovery.

| Baseline | Stored bytes | Original Actions artifact | Evidence |
| --- | ---: | --- | --- |
| Word Search 127 | 46568661 | 15957491680 | Size matches; verification ZIP 11463980 also matches 15957097901 |
| Grid Hunt QA763 | 12992899 | 15961275640 | Size matches; save evidence 495 bytes matches 15960709659 |
| Crossroads 3004 | 16828787 | pending exact receipt | Named archive located; source and digest comparison pending |
| Inventory 100003 | 877886 | 15996332942 | Size matches; nested APK identity and independent rehash pending |

Original Actions metadata reports Word Search signed archive expiry Dec19 22:39:43 UTC, Grid Hunt QA763 Dec20 00:20:42 UTC, Inventory Dec20 15:59:16 UTC; all expired=false at inspection. Existing Drive entries report not_shared; no sharing changes made. Newer Sudoku Build36 original/audit, Grid Hunt QA797 original/save evidence, Sector Rebound approved V2 cover/storefront kit/gallery/regression archives also located. Build36 original reports shared=true with access not verified; reconcile intended owner access separately, no automatic permission changes. No new downloads, hashes, CRC, signing or release acceptance established here. Private locators omitted. Next reconcile exact receipts and creative companion inventories; preserve existing copies rather than duplicate.
