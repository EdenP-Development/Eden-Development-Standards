# Operation Phosphor — Privacy, Data Handling and Player Safety Policy

**PREPUBLICATION DRAFT — documented RC8 browser edition only. Not effective or approved.** Separate Android Preview and any future connected edition require their own reconciled disclosures. Bracketed items are unresolved.

## 1. Product and scope
Operation Phosphor is a browser arcade game distributed through itch.io. This notice covers the documented RC8 browser edition. [Confirm exact distributed archive, responsible publisher and effective date.]
## 2. Privacy principles
The reviewed browser game uses local progress storage to support continued play, without requiring a connected gameplay account in ordinary browser play.
## 3. Information handled and why
The reviewed save stores configuration, best runs, credits, purchased/unlocked game items, combat statistics, awards, campaign progress and lore records. These support play and progression. Synchronization metadata may include a locally generated lineage identifier, revision and last-change timestamp if the bridge-enabled synchronization path is available. [Confirm actual runtime and recipients.]
## 4. Storage and hosting
Progress uses browser local storage; a profile replacement path can retain a previous local copy. Storage is scoped to the browser origin and subject to browser availability and retention. The itch.io hosting platform operates separately.
## 5. Connectivity
The reviewed self-contained HTML contains a native synchronization bridge path, guarded by the presence of PhosphorNative.postMessage. Ordinary browser play is designed to be local; do not equate the staged bridge with active browser cloud service. [Verify actual hosted browser behavior, bridge absence and network requests.]
## 6. Permissions
Browser controls use touch capability and viewport information for input/layout. [Verify browser permission prompts and actual delivered behavior.] This notice does not cover Android manifest permissions.
## 7. Accounts and profiles
The Service Record is a local gameplay profile. The reviewed browser edition does not require a gameplay account for solo or local split-screen play. [Confirm no active account service in delivered browser package.]
## 8. Multiplayer and other users
Dual Ops is same-device split-screen. Online matchmaking, public profiles and rankings are planned, not offered in the documented RC8 browser scope.
## 9. User-generated content
No public user content feed is identified in documented RC8 modes. [Confirm delivered UI and any user-input fields.]
## 10. Communication
The documented browser modes do not offer online player chat. [Confirm actual release behavior.]
## 11. Safety and parental guidance
Local head-to-head play takes place on the same device. [Confirm actual safety controls and intended audience; no invented moderation or reporting mechanism.]
## 12. Children's privacy
[Confirm intended audience and applicable obligations, including any hosting or identifier handling relevant to children; no compliance or exemption claim.]
## 13. Advertising, analytics and tracking
Initial static review found no direct fetch, XMLHttpRequest or WebSocket matches in the inspected HTML and no external script source tags identified in the targeted scan. [Verify complete packaged inventory, hosted runtime and tracking/advertising practices before stating absence.]
## 14. Purchases and payments
Credits and purchased items in the reviewed save represent game progression. [Confirm listing price, donation options and absence or presence of actual payment features.] Storefront transactions, if any, are handled separately.
## 15. External sharing and links
[Confirm actual browser export and external link behavior; do not promise a portable export feature based on native recovery code.]
## 16. Third-party services
itch.io may handle hosting and storefront information under https://itch.io/docs/legal/privacy-policy. Native Play Games code is outside this browser notice. [Confirm delivered dependencies and any other recipients.]
## 17. Security and limitations
The inspected profile is stored as JSON in browser local storage; do not assume application-level encryption. Device and browser protections vary. No absolute security guarantee.
## 18. Backup and portability
The source includes a local previous-profile backup and validation logic associated with profile replacement. Native bridge recovery and cloud synchronization are not established browser features. [Verify actual browser user controls before describing backup or restoration availability.]
## 19. Retention and deletion
Browser site-data controls may remove progress, recovery records and metadata for the relevant origin. This may permanently erase progress. [Confirm actual retention and controls.]
## 20. Privacy and parental rights
[Confirm applicable request rights, response process and monitored private contact.] Do not submit personal information in public comments.
## 21. International considerations
[Confirm applicable territories, legal bases, recipients and transfers, including hosting.]
## 22. Changes to this policy
[Confirm effective date.] Review before material changes to accounts, online play, cloud synchronization, permissions, tracking or distribution. Preserve prior release-specific disclosures.
## 23. Contact
[Confirm actual responsible publisher and monitored privacy inquiry method.] Ordinary game feedback may use https://sir-spudacus.itch.io/operation-phosphor; do not post private information publicly.

## Internal release review — remove from public copy
Original browser draft retained in Git history. Reviewed current main HTML blob 9d45c9b6cc0aeb1080aba24383fd0648b97471d6 (491231 characters), README blob 92fc40777c8860e959c72bc8d3f9f72b27b71506; saveProfile/loadProfile lines 5370–5410, profile replacement 5490–5504, guarded native bridge 1663–1724 and recovery UI 1888–1905. Initial static targeted scan only, not comprehensive dependency/egress audit. Exact itch archive and hosted runtime remain unverified. No public policy approval, legal determination or live route. Proposed stable route /privacy/operation-phosphor/ remains unpublished. Apply templates/PRODUCT_PRIVACY_POLICY.md and existing data register. Android Preview remains separate, with OfflineGateway and inactive Play Games foundation per android/README.md. No app or website production changes.
