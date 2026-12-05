# Signing key management

## One stable identity per distribution channel
Maintain existing production and persistent QA identities. A disposable preview uses a distinct package and is never advertised as an update. Never generate a replacement key automatically when an existing key is unavailable. New apps document a channel and signing plan at project initiation. Android persistent internal test builds require a dedicated product-specific internal signer before first distribution; disposable local/CI fixtures may use ephemeral keys but must not be advertised as updateable. Plan a distinct production identity and preserve established channels; no retrospective rotation.

## Private custody (owner action)
1. Keep original keystore in an owner-controlled encrypted vault, outside all Git repositories. Store password in a password manager; protect vault and manager with strong authentication and recovery options.
2. Keep a second independently recoverable encrypted copy (for example encrypted offline storage). Verify recovery before the first persistent test build is distributed, and again before public release and periodically thereafter. Do not rely on ChatGPT sessions, runner files or expiring artifacts.
3. Record private backup location, alias, recovery instructions and verification date inside the private vault. Public registry records only package, certificate fingerprint, version, source, release evidence and non-secret custody status.
4. Configure each project's Actions secrets from the original backup using organization Actions secrets by default, restricted to selected repositories that require that key; check repository-level or environment-level overrides and actual access before use. Keep existing working configurations unless a reviewed migration is required; never paste secret values into chat or logs. Secret names may vary across existing projects. GitHub secrets are build inputs, not a retrievable backup.
5. Preflight using keytool certificate SHA-256 and the pinned public fingerprint. Stop on missing/wrong secrets. Sign only trusted reviewed source in a least-privilege workflow; never run signing with untrusted PR code. Disable shell tracing, protect temporary files, clean up always, never upload keys or signing properties.
6. Verify the finished APK with apksigner and aapt. Compare package, certificate, increasing versionCode and hash; record a release receipt.

Do not consider custody established until the owner verifies both backups and an original-certificate preflight passes. A public APK contains a certificate, not the private key.

## New-project signing gate
Use the new-project starter at inception. Record intended channel, package/bundle identity, signer requirements and owner custody plan in APP_REGISTRY.json or the project handoff until scope is established. Prefer product/channel-specific secret names; existing names remain valid if access is restricted. For new Android channels, prefer the proven two-secret configuration (keystore Base64 and password), fixed alias and public pinned certificate fingerprint, with a shared store/key password where the keystore format supports it. Add distinct credentials only for a concrete platform requirement; preserve existing working identities. Verify names and selected-repository scope without exposing values. Before a persistent Android test APK leaves the disposable environment, verify both encrypted recovery copies and original private-key operation, configure scoped secrets, sign reviewed source, independently verify APK identity, and retain the exact APK and receipt. For a continuing update series, prove matching signer and increasing version across independent builds. For other platforms document applicable signing, publisher identity, upload credentials or deployment identity and the corresponding distribution gate; browser-only projects need not create an Android key. No universal organization key. No key rotation or changes to existing application IDs merely to conform.

## PORT-23 — Independent owner recovery readiness (2026-11-30)

Registry reconciliation: six current intended private Android signing identities have recorded successful signing or private-key preflight evidence; none has confirmed independent owner recovery in the inspected registry. This is documentary status, not a live key test or evidence of loss. Public/test-only signers and future unconfigured channels are excluded. Crossroads production and beta refer to the same certificate, not two keys.

| Product / channel | Recorded certificate SHA-256 | Recovery priority |
| --- | --- | --- |
| Sudoku current itch beta | 9d7b30b2b5dccaa4b87843fdff6f2d836d6207ea64b726ef837730572a04cf3d | First: distributed successor; Beta 4 readiness |
| Word Search itch beta | c29c0c593ac99ae81b5a5aaf5fca37bbed3bbd419e8f08287296de6681babba3 | Signed candidate; owner-directed resumption |
| Crossroads permanent beta | e13d5b336c01a7ca4f29e83072ac304adc3a4233cf484b43268a88aec3f28914 | Signed frozen candidate |
| Eden Comms internal | dad2159585f8bc804c47de056bf8a2c2f546ad25893cb64e0448eb0cf8676d06 | Internal continuity; NO-SHIP unchanged |
| Grid Hunt itch beta | 004f83350ed36c019987db2168090b318857d0e00f921bebf6076c4830ccafe6 | Unpublished signed proof |
| Sector Rebound intended beta | 43840f1525c03a5279fa4d76723b593779fad5837c655296f182cb642e4656c7 | Preflight only; actual signed beta not established |

Historical exceptions: Sudoku legacy public Beta 1 signer unresolved; Sector Rebound historical production encrypted backup exposure/access requires separate assessment. Do not use the historical blob as a trusted recovery source without review. Sudoku persistent QA custody remains unverified. Other public/test QA signers do not count as confidential production identities. Taters browser and Phosphor test preview do not require provisioning a production key now.

### Owner-local recovery procedure
1. On a trusted owner-controlled computer, inventory existing keystores and encrypted backup containers across owner-authorized old drives, existing vaults and backups. Record paths privately. Do not copy key bytes into chat, Git, CI artifacts, or ordinary QA archive storage. Avoid reset, deletion, rotation, password guessing or speculative key generation.
2. Match each candidate's public certificate fingerprint to the exact registry channel using trusted local keytool. Enter passwords interactively; do not put them on command lines, in scripts or in logs. A file name or certificate match alone is not evidence of private-key possession.
3. Verify two independently recoverable encrypted copies using the existing vault/offline backup approach. Confirm recovery credentials are obtainable independently of the same single device or account. A synced mirror alone is not independent.
4. Restore each copy separately in a protected temporary workspace and verify the original certificate and private-key operation using a harmless local signing fixture. Verify that fixture's signature with trusted SDK tooling. Do not publish it or install over a real player app. Clean temporary material under local storage policy.
5. Record only non-secret results in the public registry: channel, date, primary recovery pass/fail/pending, secondary recovery pass/fail/pending, certificate match, private-key operation, owner confirmation and remaining gaps. No paths, passwords, aliases or recovery codes.
6. If unavailable or mismatched, stop affected distribution, preserve existing installs and archives, and investigate original recovery. Separate-package migration or platform-specific remediation requires owner approval.

Suggested execution order: Sudoku current beta first, then Crossroads and Eden Comms, then Word Search, Grid Hunt and Sector Rebound as release timing warrants. Historical exceptions remain separate. No new tooling, subscription or mandatory recovery of unconfigured channels. Local owner action is necessary; no key material accessed, recovered, generated or transferred by this checkpoint.
