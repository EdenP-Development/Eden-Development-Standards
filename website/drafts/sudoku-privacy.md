# GridMates: Sudoku — Privacy, Data Handling and Player Safety Policy

**PREPUBLICATION DRAFT — Beta 3 candidate only. Not effective, approved or applicable to Beta 2.** Bracketed items require resolution before publication. This is one consolidated policy following templates/PRODUCT_PRIVACY_POLICY.md.

## 1. Product and scope
This notice describes GridMates: Sudoku for Android, version 1.0.0-beta.3 (32), developed under the Spudacus name. [Confirm responsible publisher, applicable distribution channels and effective date.] Storefronts and the Eden Practical website have separate practices; this notice describes the game.

## 2. Privacy principles
Sudoku is designed for offline play and direct nearby multiplayer without a gameplay account. Local progress and player-selected settings support gameplay and continuity. We aim to avoid unnecessary data collection.

## 3. Information handled and why
The game stores a curated display name, random local installation identifier, puzzles, pencil notes, assistance, completions, match records, achievements, cosmetic ownership, preferences and recent play statistics to continue play and show progress. Nearby play also handles room identifiers, local network endpoints, selected appearance, game state, approved messages, reactions, cell indicators and reconnection credentials. Connected players receive relevant game and communication information. This is not equivalent to sending all local profile data to the developer. [Confirm actual runtime egress, diagnostic behavior, applicable legal bases and disclosure classification.]

## 4. Storage and hosting
Progress, settings and saved multiplayer state use private app storage with local recovery files. No developer-operated gameplay cloud or account-based cloud recovery is identified in this release's reviewed implementation. User-selected backup destinations may be external services.

## 5. Connectivity
Solo and Daily puzzles work offline. Co-op and Versus use direct TCP connections over shared Wi-Fi. Discovery advertises a generic room label, room identifier, local endpoint, protocol version and room-code requirement. No hosted matchmaking is identified in the reviewed implementation. [Confirm actual network behavior and external requests.]

## 6. Permissions
The reviewed production package declares internet access, network state, Wi-Fi state and multicast access for connectivity and nearby discovery, plus an internal signature-protected receiver permission. It does not declare location, camera, microphone, contacts or broad external-storage access. Backup and restore use a user-selected document picker. Without a suitable network, nearby multiplayer is unavailable; offline play remains available. [Verify delivered package and denial behavior.]

## 7. Accounts and profiles
No gameplay registration or login is required. Display names consist of approved word combinations; some words are earned through play. A random local identifier distinguishes the installation. Older arbitrary display names may be normalized during upgrade. There is no gameplay account to close or recover. Reconnection credentials are specific to nearby sessions, not account passwords.

## 8. Multiplayer and other users
A participating device hosts the room and the other joins it. Room codes are enabled by default for players without a saved preference and can be changed in settings. Partners exchange names, appearance and relevant game state after joining. Room codes restrict admission but do not verify real-world identity. Names may remain in saved multiplayer state; credentials allow a reserved partner to rejoin.

## 9. User-generated content
This version does not offer unrestricted name or chat text entry, player image uploads or a public content feed in the reviewed game features. Players choose developer-defined names, messages and emotes and interact with puzzle cells. These selections are still user-to-user communication. The restrictions reduce opportunities for inappropriate content but cannot prevent all misuse. No exemption from storefront UGC requirements is claimed.

## 10. Communication
Quick Chat uses preset messages and approved emotes; Co-op also offers temporary cell attention markers. The host keeps up to 30 recent messages/reactions in room memory for same-partner reconnection. Replacing the partner or closing the room clears that history. Partner Ping markers are not saved in reconnect history. Hiding incoming communication does not erase room history or suppress ordinary partner selection. No unrestricted text or voice chat is offered in the reviewed communication implementation.

## 11. Safety and parental guidance
Use nearby play with people you know on trusted Wi-Fi. Keep room codes and reconnection credentials private. Players can hide incoming messages/reactions and leave a room. Curated communication is not a substitute for parental supervision. No centralized moderation, reporting or age-verification service is identified in the reviewed implementation. [Resolve applicable Amazon safeguards, verify available controls and confirm a private safety contact before publication.]

## 12. Children's privacy
The proposed Amazon audience includes children; final audience and applicable requirements must be confirmed. The game is designed without gameplay registration, unrestricted chat or advertising. Local identifiers, curated names, progress and nearby exchanges are described above. Parents should supervise nearby play and file sharing. [Complete COPPA and applicable regional assessment, including collection of persistent identifiers, peer disclosure, parental notice/consent where required, retention, access/deletion and request handling. Do not assert internal-operations exemption or compliance without evidence.]

## 13. Advertising, analytics and tracking
No advertising, billing or analytics SDK integration was identified in the reviewed source and resolved dependency inventory. [Confirm delivered runtime and storefront wrapper behavior before making final statements about collection, tracking, sale or targeted-advertising sharing.]

## 14. Purchases and payments
The proposed Beta 3 Amazon release is free, with no in-app purchases or subscriptions identified in the reviewed game implementation. Storefronts may separately process their own account and transaction information under their terms. [Confirm actual listing and payment behavior.]

## 15. External sharing and links
Players may manually export progress files and the reviewed candidate offers an installer-sharing option using Android's sharing interface. Installer sharing does not intentionally include saved progress. A chosen recipient or storage provider may process shared files under its own terms. Branded result-card sharing is not implemented in this candidate; it is a future proposal. [Verify installer-sharing compatibility with the actual storefront; retire it only in an approved update.]

## 16. Third-party services
The reviewed dependency inventory primarily includes AndroidX, Compose and Kotlin components. Android, the selected storefront and user-selected file providers may process information independently of the game. [Confirm actual recipients, applicable provider privacy links and delivered dependency behavior.]

## 17. Security and limitations
Nearby game traffic is not encrypted; room codes and reconnect credentials provide admission/rejoin controls, not confidentiality. Use trusted Wi-Fi. Local game records and exported backups use JSON-based storage; do not assume application-level encryption. Device protections depend on the operating system and configuration. No absolute security guarantee is made.

## 18. Backup and portability
Optional progress backups include Solo/Daily progress, match records, earned unlocks, achievement identifiers, selected name and preferences, excluding active multiplayer rooms and reconnection credentials. The player chooses where to save the file. Restore previews and validates the import and requires confirmation before replacing progress. Android automatic app-data backup is disabled in the reviewed package. Keep exported files in a safe location before uninstalling or changing devices.

## 19. Retention and deletion
Local data is retained to continue play. Older records may be pruned, and recovery copies or damaged-save archives may remain locally. Room communication retention is described in section 10. Clearing app data or uninstalling can remove local progression and recovery files. External backups and other players' copies are not removed by clearing your device. [Confirm retention criteria and applicable deletion obligations.]

## 20. Privacy and parental rights
Players control local progress, backups and app-data deletion. [Confirm applicable access, correction, deletion, consent withdrawal, parental verification and complaint rights, response process and timing. Provide a monitored private request channel before publication. Do not submit personal information through public comments.]

## 21. International considerations
Nearby exchanges occur between participating devices; user-selected services and storefronts may process data in other locations. [Confirm intended territories, applicable regional privacy and children's privacy obligations, legal bases and international transfers/safeguards where required.]

## 22. Changes to this policy
[Confirm effective date and publication route.] Review this notice before material changes to data handling, audience, permissions, communication, monetization or third-party services. Provide required notice and obtain renewed consent where applicable before new processing. Preserve prior release-specific notices.

## 23. Contact
Spudacus is the game brand. [Confirm actual responsible publisher and monitored private privacy/safety contact, including any legally required address or phone details.] Ordinary game feedback may be posted at https://sir-spudacus.itch.io/gridmates-sudoku; do not post private information there.

## Internal release review — remove from public copy
Source b61d46477c0d8e9a8ac38be349594153393f6d7f; signed candidate APK SHA256 e1d231606dbf809cef67c3082e39390081c5eb66f8cafd08597bb5a411dae08d per CI run 46129668921. See SUDOKU_AMAZON_SCOUT.md SCOUT-05A–06 for exact-source, package, dependency, network and backup evidence and limitations. Original product draft docs/GRIDMATES_PRIVACY_POLICY_DRAFT.md remains product-owned source; website draft is consolidated publication candidate, not replacement for prior effective versions. AboutGame has local privacy disclosure but no complete policy link. All bracketed items remain release review tasks; actual delivered runtime/egress, child-directed/COPPA/UGC applicability, Amazon declarations, publisher/contact and effective date open. No legal clearance or live policy URL. Keep Beta 2 draft separate. GROW-03 result sharing deferred; installer sharing remains in exact candidate. Owner approval and actual publication/access/link verification required. No private evidence or credentials in public policy.

## SCOUT-11A — Contact reconciliation (2026-11-29)
Proposed player-facing contact wording: For questions about privacy, your information or player safety, visit https://eden-practical.pages.dev/support and use the private contact form. You may provide a reply email voluntarily. Google Forms processes submissions; see https://eden-practical.pages.dev/privacy for website/contact practices. Do not include sensitive details or post them in public comments. Parents or guardians may contact the developer on behalf of children. Spudacus is the development brand under Eden Practical. Applicable responsible operator identity and required direct contact particulars, effective date, child/privacy determinations and exact delivered behavior remain publication checks. Owner confirmed form configured, not independently submission-tested. No published policy yet. Keep release-specific wording; Beta2 permits different communication from Beta3. Current retrieved itch listing shows Beta2; Beta3 publication owner-reported but not independently confirmed.
