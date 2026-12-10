# Sector Rebound — Privacy, Data Handling and Player Safety Policy

**PREPUBLICATION DRAFT — eventual accepted Android itch.io Beta 1 only. Not effective or approved.** Remaining brackets require release-specific resolution. Shared contact and brand decisions are reused from the December 5 hub standard.

## 1. Product and scope
Android itch.io Beta 1 candidate only; version 0.9.80-beta.1, versionCode 1, package com.playereden.ricochetrumble.beta. Spudacus is the game publishing identity under Eden Practical, an independently operated development venture. [Confirm retained signed artifact, required operator particulars and effective date.].

## 2. Privacy principles
Designed for local play without a gameplay account.

## 3. Information handled and why
Settings, named Custom Match presets, aggregate Solo statistics, cosmetics, onboarding flags, result deduplication identifiers; Daily Sector records if enabled. Nearby sessions may exchange game input, lobby and match state.

## 4. Storage and hosting
Local WebView storage and recovery records; [verify exact retention].

## 5. Connectivity
If enabled, nearby discovery and manual IP joining use direct TCP. WebView remote network loading is blocked in reviewed implementation; native traffic remains separate.

## 6. Permissions
Current source manifest and prior unsigned package declare INTERNET (nearby TCP connections), ACCESS_NETWORK_STATE (network connectivity) and ACCESS_WIFI_STATE (Wi-Fi state); allowBackup=false. [Verify final retained signed package.]

## 7. Accounts and profiles
Account-free design; local Dossier records. [Confirm final scope.]

## 8. Multiplayer and other users
If Local Play enabled, peers exchange lobby settings, inputs, scores and session state. [Confirm actual modes and admission.]

## 9. User-generated content
Custom preset names are editable; [verify their visibility, other editable content and applicable safeguards].

## 10. Communication
[Verify actual communication features and controls; do not infer chat from match networking.]

## 11. Safety and parental guidance
Use trusted networks; [confirm actual audience and safety controls].

## 12. Children's privacy
[Confirm audience and applicable children's privacy obligations.]

## 13. Advertising, analytics and tracking
Reviewed inventory identifies local rendering libraries, not ad or analytics SDKs; [verify complete final dependencies and runtime].

## 14. Purchases and payments
[Confirm actual price and payment features.]

## 15. External sharing and links
Explicit backup copy/share through selected external app; named presets may be included.

## 16. Third-party services
Android, download platform and selected sharing recipients may process information separately; [confirm actual providers].

## 17. Security and limitations
Direct TCP not established encrypted or authenticated; Android cleartext traffic setting does not encrypt raw sockets. JSON backups are not encrypted.

## 18. Backup and portability
User-directed JSON backup of supported stores; restore may retain recovery values. [Verify final backup scope and restore.]

## 19. Retention and deletion
Edit settings and delete presets; clearing app data normally removes local records, not external copies. [Verify recovery retention and logs.]

## 20. Privacy and parental rights
Privacy and parental inquiries can use the owner-confirmed monitored [Eden Practical support form](https://eden-practical.pages.dev/support). [Confirm applicable rights, response procedures and any required direct operator particulars.]

## 21. International considerations
[Confirm territories, obligations and transfers.]

## 22. Changes to this policy
[Confirm effective date; review material changes before release.]

## 23. Contact
Spudacus under Eden Practical. Use the [private support form](https://eden-practical.pages.dev/support) for privacy, parental or confidential safety inquiries. Ordinary gameplay feedback may use itch.io comments. Do not post backups or private network information publicly.

## Internal release review — remove from public copy
Source-pinned product draft and data register at c2447b5d0c98ab717acda9dba2cbcbfdd653c934, docs/SR_HUB_16A_ITCH_PRIVACY_REVIEW_DRAFT.md and docs/DATA_HANDLING_REGISTER_2026-11-27.md. Existing product drafts unchanged. Review17A disposable QA is not permanent beta. Original-key APK rehearsal passed run 48237230604; package/version and staged checksums verified by runner, no signed APK retained. Owner accepted general gameplay and deferred additional physical two-phone LAN testing; multiplayer remains experimental. Exact retained signed artifact, enabled features, runtime WAN/LAN, dependencies, retention, audience, applicable legal particulars and policy publication approval unresolved. Shared contact is confirmed per PRIVACY_STANDARDS.md and CUSTOMER_SUPPORT.md, not a new owner question. No public route or legal clearance.
