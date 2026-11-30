# ChatGPT client compatibility field study — 2026-11-30

Status: provisional observation; open for retest and supersession. Scope: Eden development workflow, same account and conversation, GitHub connector. Date: 2026-11-30 UTC; successful browser merge recorded at 23:35:42 UTC (18:35:42 EST).

## Observations

| Client | Observed behavior |
| --- | --- |
| Installed Windows ChatGPT application | Repository inspection and CI reads succeeded. Repository mutation requests repeatedly led to Work handoff or assistant-reported routing restrictions. Switching to Instant did not resolve the observed behavior. Not every model/configuration exhaustively tested. |
| Desktop browser ChatGPT | Owner confirmed the successful continuation was sent from the browser, not the phone. PR #290 was actually squash-merged and the central registry updated without a Work handoff. |
| Android ChatGPT application | Earlier direct GitHub development succeeded; owner confirms this current documentation request is from the phone. |

Evidence: [Eden Comms PR #290](https://github.com/EdenP-Development/Eden-Comms/pull/290), [merge commit](https://github.com/EdenP-Development/Eden-Comms/commit/30cee6e81cf8713bf5b1ad15056e0df90b8248a6), [hub checkpoint](https://github.com/EdenP-Development/Eden-Development-Standards/commit/bb0e7d236aaea488ca2dd00f91714c6051c6980f). CI run 46535065015 succeeded before merge. The browser success corrects the assistant's earlier attribution to mobile.

## Interpretation and limits

The observed difference is associated with the installed Windows client, not desktop hardware generally. Root cause unknown: possible client-specific routing, feature rollout, configuration, or intended product boundary. No vendor confirmation; not proof of a bug, permanent restriction, or universal behavior. Installed app version, exact model for every trial, and browser version were not recorded. Some failed mutation attempts were assistant-reported restrictions rather than independently logged rejected API calls. External community reports discussed in chat are leads, not verified evidence for this incident.

## Temporary development CONOP

Use desktop browser or Android Chat for routine authorized GitHub work when available; reserve PC Codex for substantial local implementation/build/test work and Work for tasks where it adds value. Keep repository checkpoints current. Do not bypass permissions, repeatedly trigger declined handoffs, or assume all clients always support the same operations. No permanent client ban or mandatory platform choice; owner prefers effective installed PC ChatGPT use when available.

## Revalidation

Retest after app updates, routing changes, or at owner request. Record UTC timestamp, client/version, model/effort, mode, same account/project, and whether read plus an authorized low-risk documentation mutation actually succeeds. Use a legitimate pending task or disposable branch; never merge solely to test a client without normal acceptance checks. Distinguish requested handoff, declined handoff, absent action, actual API failure, and successful mutation. Record commit/PR evidence. If desktop app succeeds, update this study and operating guidance rather than treating the original observation as permanent. Keep original history intact. No scheduled retest or new usage commitment implied.
