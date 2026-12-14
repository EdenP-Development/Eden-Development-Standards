# Sector Rebound — Privacy, Data Handling and Player Safety Policy

**Release candidate — not yet effective or approved for publication.**

## 1. Product and scope
This notice describes Sector Rebound for Android, Beta 1 (0.9.80-beta.1), distributed through itch.io. Spudacus is the game publishing identity under Eden Practical, an independent development venture. This notice does not replace the privacy policies of the download platform or other services.

## 2. Privacy principles
The game is designed for local play without a gameplay account. You can play solo without connecting to another player. Nearby multiplayer and optional external sharing involve additional data handling described below.

## 3. Information handled and why
The game stores settings, Custom Match rules and named presets, aggregate solo match statistics, equipped cosmetics, onboarding flags and internal identifiers used to avoid duplicate results. Where Daily Sector is available, records include dates, attempts and best results. These records support preferences, progress and gameplay.

## 4. Storage and hosting
Game records are stored locally in the Android app's WebView storage. Recovery records may retain earlier or damaged values to help recover progress. The reviewed game implementation does not use a developer-hosted player account database.

## 5. Connectivity
Nearby multiplayer can use network service discovery or manual IP address and port entry to establish direct TCP connections. The Android WebView is configured to block remote network loading; native networking operates separately. Nearby play does not guarantee network isolation.

## 6. Permissions
The reviewed Android build declares Internet access, network state and Wi-Fi state permissions to support nearby networking. Android automatic app backup is disabled in the reviewed manifest. These settings do not by themselves prevent all device or platform processing.

## 7. Accounts and profiles
No gameplay account is required. The Dossier provides locally stored gameplay records rather than a hosted player profile.

## 8. Multiplayer and other users
When you use nearby multiplayer, connected devices may exchange endpoint details, lobby rules, player input, match identifiers, timing, scores, actor and session state. Other participants may receive information needed to run the match. Nearby multiplayer is experimental in Beta 1.

## 9. User-generated content
Custom Match preset names can be edited and may be included in a portable save backup. Avoid including personal or sensitive information in names or other content you choose to share.

## 10. Communication
Nearby networking exchanges gameplay and session information. Do not interpret that functionality as a private messaging or secure communications service.

## 11. Safety and parental guidance
Play on trusted networks with people you trust. Parents and guardians should review the game's combat content, nearby multiplayer and external sharing options before allowing younger players to use them.

## 12. Children's privacy
The game does not require a gameplay account or request a child's name or date of birth as part of the reviewed gameplay design. Parents or guardians with privacy concerns can contact Eden Practical. External services may have their own age restrictions and privacy practices.

## 13. Advertising, analytics and tracking
The reviewed game dependency inventory identifies local rendering libraries rather than advertising or analytics SDKs. This is not a promise that Android, itch.io or another external service collects no information.

## 14. Purchases and payments
The reviewed game implementation does not include a connected in-game purchasing SDK. Any price, optional payment or donation offered through the download platform is handled separately under that platform's terms and privacy practices.

## 15. External sharing and links
You may explicitly copy, save or share supported game records using an external app of your choice. Shared backups may include named presets. Only share them with recipients you trust.

## 16. Third-party services
Android, itch.io, the Eden Practical support service and apps you select for sharing may process information according to their own terms and privacy policies. This notice covers the game, not the independent practices of those services.

## 17. Security and limitations
Direct TCP gameplay has not been established as encrypted or authenticated. Android's cleartext traffic setting does not encrypt raw sockets. Portable JSON backups are not encrypted by the game. No system can guarantee absolute security.

## 18. Backup and portability
The Dossier backup feature exports supported local records in readable JSON format. You can choose where to keep or share them and import a supported backup. Restore operations may retain recovery information locally. The reviewed implementation does not automatically upload these backups.

## 19. Retention and deletion
Local records may remain until changed, removed or app storage is cleared. You can edit settings and delete Custom Match presets. Clearing app data or uninstalling normally removes local app records; export a backup first if you want to keep progress. This does not erase external copies or guarantee deletion of operating-system logs.

## 20. Privacy and parental rights
You may contact Eden Practical about privacy concerns, parental inquiries or requests relating to information handled by the developer. Applicable rights depend on your jurisdiction. Avoid sending complete backups, credentials or private network details unless a safe procedure has been agreed.

## 21. International considerations
External platforms and support services may process information in locations outside your own country. Their respective notices explain their processing arrangements. Applicable local privacy rights are not waived by this notice.

## 22. Changes to this policy
This notice applies to the identified Beta 1 release. Material changes to game data practices will be reflected in an updated notice. Check the published policy for its effective date and subsequent revisions.

## 23. Contact
Spudacus under Eden Practical. For privacy, parental or confidential safety inquiries, use the [Eden Practical support form](https://eden-practical.pages.dev/support). Ordinary gameplay feedback may use itch.io comments. Do not post backups or private network information publicly.

## Internal publication checklist — exclude from public copy
- Effective date, intended audience and required operator particulars remain release decisions; confirm applicable legal and platform requirements before publishing.
- Retained signed APK evidence: RELEASE-39 and RELEASE-40, product PR #196. Exact APK SHA-256 9e6086c1894cda4075438f34d457ef599ae947ef4421f2ae05b3ec846cb1fc1e, staged source a3bf97b0eb9d2630d726e912a0ed10b8b539923a. Runner verified signing and payload; private backup metadata matches. Independent local SDK signature and exhaustive runtime privacy verification not performed.
- Confirm enabled Daily and LAN scope, packaged dependencies, retention and runtime behavior before final claims. Source references: docs/DATA_HANDLING_REGISTER_2026-11-27.md and docs/SR_HUB_16A_ITCH_PRIVACY_REVIEW_DRAFT.md. Shared support route and brand reused. No public deployment or legal clearance.
