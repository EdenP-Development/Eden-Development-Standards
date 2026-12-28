# Eden Practical — App Idea Backlog
Updated: 2026-12-28
Status: Living idea list, not release commitments.

## Product direction
Eden Practical makes straightforward, reliable software that does a useful job without unnecessary features. Local-first by default where feasible; no mandatory cloud/account just to use core personal tools. Simplicity is intentional, never at the cost of data integrity, accessibility, security, or recovery. The same product may serve home and small-business use through optional capabilities, not separate bloated editions. Revenue should come from genuine value, potentially business licensing/support, not intrusive ads or forced subscriptions. Evaluate real user workflows before committing to scope.

## Active concept — Eden Inventory
A household-first inventory and replenishment tracker with optional path toward small-business use. See [Inventory discovery brief](EDEN_INVENTORY_BRIEF.md). Prioritize simple item records, quantities, units, locations, purchase links and prices, photos, low-stock prompts, recurring replenishment, shopping list, and clearly labeled cost estimates. Optional QR/barcode lookup and team sharing later. No automatic inventory claims.

## Active project — Eden Ledger (2026-12-28)
Owner-created [public repository](https://github.com/EdenP-Development/Eden-Ledger), Android-first personal alpha; chronological bills/payday cash-flow planning with recurrence, variable/uncertain amounts, rollover and shortfall forecasts. Optional utility history, debt grouping/payoff/consolidation scenarios and savings planning are roadmap items, not implementation. [EL-00 handoff](https://github.com/EdenP-Development/Eden-Ledger/blob/feat/personal-alpha/CONTINUE_HERE.md) records scope, privacy, proposed starter and signing boundaries. No real financial data in public source/CI, no APK or release authorization, no signing secrets provisioned; persistent internal use remains gated by identity, recovery and acceptance. Product chat owns implementation. No storefront or website update.

## Parked candidates
| Concept | Core job | Important boundary |
|---|---|---|
| Eden Fieldbook | Timestamped offline notes, observations, photos, and simple exportable field reports | Avoid unnecessary case-management complexity |
| Eden Ready | Household emergency supplies, kit checklists, expirations and plans | Do not imply guaranteed emergency connectivity |
| Eden Pathfinder | GPS coordinates, waypoints, offline navigation helpers | Safety-critical limitations and map licensing |
| Eden Handoff | Clear shift/project handoff and outstanding-task summaries | Avoid full enterprise project-management creep |
| Eden Forms | Simple inspections, checklists and report exports | No assumption of regulatory certification |
| Eden Garage | Vehicle maintenance and parts tracking | Could begin as Inventory template instead |
| Eden Toolkit | Small standalone utilities and calculators | Only include tools that add real value |
| Eden Roster | Local staff/attendance/accountability lists | Avoid collecting sensitive details by default |
| Eden Relay | Nearby device file/note transfer | May be a reusable Eden Comms component |
| Eden Beacon | Opt-in local check-ins and location sharing | Consent, reliability and safety first |
| Eden Vault | Encrypted offline document storage | High security and recovery bar |
| Eden Comms | Practical local communications | Existing separate active project and security/release gates |

## Backlog hygiene
- Add new app ideas here with the problem, target user and one-line differentiator.
- Mark as idea, researching, active, paused or retired. A brainstorm is not an implementation.
- Promote to its own repository and handoff only when active engineering starts.
- Prioritize actual usefulness, ease of use, tested reliability and support cost.
- Do not claim business-grade security, HIPAA compliance or offline multi-device sync without evidence.
