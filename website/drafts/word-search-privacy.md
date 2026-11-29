# GridMates: Word Search — Privacy, Data Handling and Player Safety Policy

**PREPUBLICATION DRAFT — signed Beta 126 source; not public release. Not effective or approved.** Brackets require resolution.

## 1. Product and scope
Android puzzle game; [confirm publisher, exact delivered build and date].

## 2. Privacy principles
Local-first puzzle progression with optional nearby play.

## 3. Information handled and why
Local display name, solo profile, preferences, book progress and saved pages; nearby room names, endpoints, room identifiers, game state and chat. [Confirm complete fields and recipients.]

## 4. Storage and hosting
Private app files and preferences, local restore journal and temporary postcard cache.

## 5. Connectivity
Nearby TCP sockets and NSD discovery; bounded JSON packets. [Verify discovery exposure and runtime WAN/LAN.]

## 6. Permissions
Main manifest declares INTERNET, ACCESS_NETWORK_STATE and ACCESS_WIFI_STATE; automatic backup disabled; scoped nonexported FileProvider. [Verify merged manifest.]

## 7. Accounts and profiles
Local editable display name; do not describe it as Sudoku curated naming. [Confirm account absence.]

## 8. Multiplayer and other users
Nearby Co-op and competitive modes appear in source; verify enabled release modes and admission controls.

## 9. User-generated content
Editable names and communication require actual content and moderation review.

## 10. Communication
Nearby chat exists; [verify permitted messages, retention, visibility and controls]. Room ViewModel closes on intentional leave; process death ends room.

## 11. Safety and parental guidance
Use trusted nearby networks; [verify actual safety controls].

## 12. Children's privacy
[Confirm audience, child privacy and communication/sharing obligations.]

## 13. Advertising, analytics and tracking
No ad/analytics SDK in inspected direct Gradle dependencies; [verify resolved package/runtime].

## 14. Purchases and payments
[Confirm listing and payment features.]

## 15. External sharing and links
User-directed result PNG sharing via Android share intent and scoped FileProvider; [verify exact summary fields and cache retention].

## 16. Third-party services
Android, document providers, recipients and storefront may handle data separately; [confirm actual providers].

## 17. Security and limitations
Inspected nearby wire writes JSON directly to TCP sockets; do not claim confidentiality or encryption. Backup checksums and Base64 are not encryption.

## 18. Backup and portability
Portable JSON includes solo profile, font and available book progress/sessions; validated import with confirmation and recoverable journal. Legacy imports differ.

## 19. Retention and deletion
[Verify deletion, cache cleanup and recovery retention.] External copies remain separate.

## 20. Privacy and parental rights
[Confirm applicable rights and monitored private request channel.]

## 21. International considerations
[Confirm territories and transfers.]

## 22. Changes to this policy
[Confirm date; update for material data changes.]

## 23. Contact
[Confirm publisher and monitored contact; no private information in public comments.]

## Internal release review — remove from public copy
Source 96d03402ee8249a9dfd62304d334ad370925caf9: main manifest, direct dependencies, SoloStore, GameBackupManager, NearbyCoopRuntime, NearbyRoomViewModel and ResultPostcard inspected. Exact final artifact and runtime, full chat/safety/retention and audience review pending. No live route, legal clearance or publication. Use existing shared template and release-specific approval gates.
