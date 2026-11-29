# BUS-01 — Commercial strategy v1.0

Status: owner-approved strategic direction, November 25, 2026. Individual prices, business formation, tax treatment, storefront changes and paid releases require separate decisions. This is internal development policy, not legal advice or a claim of incorporation.

## Principle
Earn the purchase rather than engineer the purchase. Build complete, useful, polished products first; price fairly; respect customers; keep operations proportionate to an independent developer's capacity.

## Phased approach
1. Development: free internal QA; prioritize reliability, usability, accessibility and maintainability.
2. Public betas: generally free or optional donations where the storefront supports them; explicit owner approval, honest beta labels and existing release gates still apply.
3. Commercial releases: prefer affordable one-time storefront purchases of complete products, without requiring in-app billing infrastructure.
4. Google Play: long-term expansion, not a current launch commitment. Verify platform policies, developer identity, testing, privacy, payment, refund, tax and territorial requirements at the actual release gate. Decide permanent listing monetization before publication; verify free-to-paid restrictions.
5. Growth: consider free products, advertising, optional ad removal, expansions or other purchases only when product fit, implementation capability, privacy and maintenance justify them. No automatic commitment.
6. EPS commercial software: consider individual purchases and business licensing; no mandatory accounts, cloud or subscriptions by default. Evaluate support and licensing obligations before offering commercial terms.

## Brand application
- Spudacus and GridMates: complete affordable paid games are the initial preference; free betas, demos, voluntary donations and bundles may be appropriate. Preserve game identity and avoid pay-to-win or intentionally frustrating mechanics.
- EPS: prefer paid, advertisement-free practical utilities. Local-first and minimal data collection remain design goals, subject to actual product evidence. Eden Comms retains all security and release gates; no sensitive-use guarantees.
- EPD: merchandise and digital designs; confirm commercial rights and marketplace terms.
- Eden Practical: umbrella identity; no assertion of registered business status.

## Engineering and customer safeguards
Do not integrate advertising, analytics, billing SDKs, license servers or mandatory accounts merely in anticipation of revenue. Use storefront-managed transactions where appropriate. Any exception requires owner approval, a privacy and dependency review, clear pricing, purchase restoration where relevant, testing, support and a maintenance plan. Avoid deceptive pricing, dark patterns and forced advertising. Respect existing purchases and access commitments; do not quietly remove promised functionality or force package/signing migrations. Document beta-to-paid transition, update entitlement and refund/support expectations before publication. No invented prices, revenue forecasts or sales claims.

## Commercial release gate
A paid release is a separate owner decision, not a consequence of passing CI or finishing branding. Require product-specific acceptance, verified distribution artifacts, accurate descriptions and limitations, compatibility/save checks, support contact, rights/provenance records, privacy/data inventory and applicable legal/storefront review. Follow RELEASE_POLICY.md, RELEASE_CHECKLIST.md, BRAND_IDENTITY.md and ITCH_PUBLISHING_GUIDE.md. Do not publish, change pricing, create accounts or register a business without authorization.

## Responsible growth
Keep business records separate from public source repositories; record gross sales, fees, refunds, expenses and net proceeds in private records. Evaluate taxes, reserves, hardware, QA, accessibility, legal and maintenance needs before discretionary reinvestment. No allocation percentages, entity choice or tax conclusions fixed by this policy.

## Follow-on work
BUS-02 legal and IP readiness; BUS-03 privacy and data handling; BUS-04 paid-release quality gates; BUS-05 Google Play readiness; BUS-06 support and maintenance; BUS-07 business formation and reinvestment. Verify current jurisdiction-specific obligations using authoritative sources when those milestones are undertaken.

## Project handoff
Read this strategy at new-project and release planning milestones. Continue current development; do not add monetization SDKs or change existing storefront pricing solely because of this policy. Record each proposed commercial model, decision status, dependencies and unresolved obligations in its project handoff. Bring genuine commercial decisions to the owner.

## GROW-03 — Optional player-driven discovery (owner direction, 2026-11-28)
Future Sudoku pilot: optional completion result text/image or screenshot with accurate statistics and a stable game product-page URL, leading to currently available storefronts. Use native Android share sheet, local generation, preview, no social SDK, tracking, automatic posting, incentives or forced sharing. Exclude private identifiers, room credentials and names by default; avoid daily puzzle spoilers; review child privacy and recipient-app behavior. Later evaluate reuse across GridMates and other games. No implementation or Amazon launch dependency. Retire in-app installer sharing at next appropriate approved update; ordinary storefront links can be shared externally. Preserve progress backup/restore.

## PORT-19 / GROW-03B — Evergreen portfolio discovery (2026-11-29 ET)
Public itch profile retrieved today lists Sudoku, The Last Taters, Operation Phosphor and Rovers of Fortune. Rovers remains excluded from active Eden Practical promotion. Sudoku listing snapshot shows Beta2 while current website source spudacus.html blob daab84fdfa2a0e9da5810a963698357b4ea3e2c5 contains Beta3 devlog; freshness discrepancy, no exact download claim. Existing profile already has follow CTA and hobby-first voice; no rewrite needed. Existing website already categorizes three available games and GridMates/in-development projects. Reuse stable canonical links, not specific APKs or version numbers. Suggested opt-in footer on game listings at next normal owner edit: "Enjoyed this game? I make other independent games too, from cozy puzzles to unusual simulations and arcade experiments. Explore more at https://eden-practical.pages.dev/spudacus or follow me at https://sir-spudacus.itch.io/." GridMates variant: "Part of GridMates — Good puzzles. Good company. Explore the collection at https://eden-practical.pages.dev/gridmates." Collection should distinguish playable vs in development; no unreleased download promises. Existing public links: https://sir-spudacus.itch.io/gridmates-sudoku, https://sir-spudacus.itch.io/the-last-taters, https://sir-spudacus.itch.io/operation-phosphor. No forced cross-promotion, popups, ads, tracking, referral incentives, child-directed commercial pressure or SDKs. Optional About-page outbound link only at normal product update after audience/store policy review; no current implementation, no changes to paused Word Search/Phosphor. Existing GROW-03 local share concept remains deferred. Use existing weekly analytics to observe public discovery; no invented conversion metrics, extra automation or manual reporting obligation. No itch, live site or product changes in this checkpoint.
