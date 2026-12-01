# Artifact recovery receipt

PORT-22D v1.0 — 2026-11-30. Complete per selected recovery point. Public-safe metadata only; private locators and confidential supporting evidence are retained separately in authorized storage. Unknown is not a pass. Use UTC timestamps and exact byte counts.

## Identity and selection
- Product / channel:
- Version / build code:
- Scope: distributed / signed candidate / private internal / disposable QA / unsigned / browser / source-only
- Preservation rationale:
- Source commit and repository:
- Prior compatible distributed baseline (or first-release rationale):
- Workflow run and artifact IDs / URLs:
- Artifact expiration (UTC, or unknown):
- Verification date and responsible reviewer:

## Original artifact
| Check | Expected | Observed | Result / evidence |
| --- | --- | --- | --- |
| Provider archive SHA-256 | | | |
| Original byte count | | | |
| Independently calculated archive SHA-256 | | | |
| ZIP CRC / format-specific integrity | | | |
| Embedded APK or browser package SHA-256 | | | |
| Package, version and certificate (if applicable) | | | |

Record whether identity came from a CI receipt or fresh trusted SDK inspection. For non-ZIP formats, record appropriate integrity checks. Explain every N/A or unavailable comparison.

## Independent storage and recovery
| Check | Result / evidence |
| --- | --- |
| Existing archive deduplication review | |
| Authorized independent upload | |
| Stored byte count | |
| Sharing / access review | |
| Complete independent retrieval | |
| Retrieved archive SHA-256 matches original | |
| Retrieved archive integrity | |

- Source/build instructions, dependency/toolchain references:
- Selected QA, upgrade, rights or security receipts:
- Private locator retained separately: yes / no / pending
- Recovery status: available / retrieved / stored / recovery_verified / blocked / source_only
- Unresolved gaps / next action:

## Separate release gates (do not infer from recovery status)
- Original private signer custody and independent recovery:
- Fresh APK signature and package verification:
- Physical upgrade / save preservation:
- Security, privacy and rights:
- Owner release authorization / actual distribution:
- Registry and handoff update references / readback:

A replacement build is a distinct recovery point, never an original-byte recovery. Do not include secrets, signing key material, private locators or personal data in public receipts.
