# GridMates: Grid Hunt — Privacy, Data Handling and Player Safety Policy

**PREPUBLICATION DRAFT — QA609 source; future public scope unresolved. Not effective or approved.** Brackets require resolution.

## 1. Product and scope
Android fictional map puzzle game; [confirm final release scope, publisher and date].

## 2. Privacy principles
Local-first training and adventure progression.

## 3. Information handled and why
Map appearance, puzzle and expedition progress, choices and earned records in local preferences; [confirm full final inventory].

## 4. Storage and hosting
Private app preferences; Android automatic backup enabled in inspected manifest.

## 5. Connectivity
Main manifest lacks internet permission; startup art downloaded at build time, not established runtime traffic. [Verify final package.]

## 6. Permissions
Main manifest declares no permissions, including location; maps are fictional. [Verify merged package.]

## 7. Accounts and profiles
[Confirm actual local profile and account features.]

## 8. Multiplayer and other users
No networking authorized for current development checkpoint; [confirm final modes].

## 9. User-generated content
[Verify editable fields and public content features.]

## 10. Communication
[Verify absence or presence of communication in final edition.]

## 11. Safety and parental guidance
[Confirm actual controls and audience.]

## 12. Children's privacy
[Confirm applicable children's privacy requirements.]

## 13. Advertising, analytics and tracking
No advertising or analytics SDK identified in inspected direct dependencies; [verify resolved dependencies/runtime].

## 14. Purchases and payments
[Confirm price and purchases.]

## 15. External sharing and links
[Verify sharing/export controls; QA screenshot capture not a public feature.]

## 16. Third-party services
Android backup/device transfer and distribution provider may process data separately; [verify backup rules and provider behavior].

## 17. Security and limitations
Local preferences are not evidence of encryption; [confirm protections].

## 18. Backup and portability
Main manifest allowBackup=true; OS backup and device transfer may occur depending on configuration. [Verify exclusions, restoration and actual manual export.]

## 19. Retention and deletion
[Verify deletion and backup retention; clearing local data may not delete external backups.]

## 20. Privacy and parental rights
[Confirm rights and private inquiry channel.]

## 21. International considerations
[Confirm regions and transfers.]

## 22. Changes to this policy
[Confirm date and review material changes.]

## 23. Contact
[Confirm publisher/contact.]

## Internal release review — remove from public copy
Source 0e173857e7a3e7d16bc04f5fe02875c2018d1586 main manifest, Gradle dependencies, MainActivity and handoff inspected. QA609 not public beta. No policy approval or final merged/runtime evidence. No live route, legal clearance or publication. Use existing shared template and release-specific approval gates.
