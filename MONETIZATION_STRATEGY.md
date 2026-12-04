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

## GROW-04 — Public search discovery baseline (2026-11-29 ET)
Actual search queries for branded game names and Spudacus returned Sudoku direct listing, Taters and Phosphor devlogs/jam records, developer profile, three Reddit Sudoku posts, and Phosphor in nanobg public collection (https://itch.io/c/6065179/nanobgs-collection). Sudoku observed on https://itch.io/games/newest/in-development/tag-sudoku, https://itch.io/games/new-and-popular/free/lang-en/tag-sudoku, https://itch.io/games/local-multiplayer/tag-mobile, https://itch.io/games/newest/lang-en/tag-sudoku and https://itch.io/games/new-and-popular/ai-assisted/tag-sudoku. These are discoverability observations, not stable rank, impressions, installs or conversions. Search snapshots disagree on Sudoku release (Beta1 listing, Beta2 devlog; current website source contains Beta3 news), so avoid treating search snippets as live binary verification. Website-specific queries returned no matching site result; direct public home/robots/sitemap retrieval unavailable in this tool, not proof of outage or deindexing. Current source robots c021045 allows crawling and names sitemap; sitemap a14063f contains 15 URLs; inspected three public game pages each have index,follow, unique titles/descriptions and canonical/OG metadata. No source SEO defect found in sampled heads; social image metadata absent, optional enhancement only using verified approved artwork during normal website work. Recommend owner optionally verify URL-prefix property in Google Search Console and submit existing sitemap after live access verification; no paid SEO, new tracking scripts, keyword stuffing or redundant daily monitoring. Existing Monday weekly analytics should compare actual public visibility and distinguish unavailable metrics; private itch dashboard views/downloads/referrers only if voluntarily supplied. No live website, storefront, app, automation or paused-project changes. Next GROW-05 lightweight release communication rhythm tied to real milestones, not arbitrary posting quotas.

## GROW-06 — Directional competitor scan (2026-11-30)
Sampled public Google Play, itch.io and Steam listings; no hands-on competitor testing, representative review survey, market sizing, revenue or willingness-to-pay estimate. Sudoku: https://play.google.com/store/apps/details?id=com.wholesomeware.multiplayersudoku (co-op), https://www.highroadsoftware.com/apps/sudokuarena/ (nearby Solo/Duel/Group), https://play.google.com/store/apps/details?id=com.duodoku.app (premium multiplayer), https://shubhamagr.itch.io/sudoku-clan, https://play.google.com/store/apps/details?id=com.ethervox.zdoku. Multiplayer alone is not unique; prioritize easy reliable local connection, comfortable UI, coaching and earnable identity. Word Search: https://play.google.com/store/apps/details?id=com.tigerapps.pencilmark, https://play.google.com/store/apps/details?id=com.BeruGames.wordsearchpremium, https://play.google.com/store/apps/details?id=com.ANOOGAMES.WordsSearchPremium, https://play.google.com/store/apps/details?id=air.WordSearchDeluxe.full. Last two retrieved US prices $1.99 each; cached prices may change. Preserve book collection identity, legibility and relaxed play. Crossroads: https://play.google.com/store/apps/details?id=com.ludo.king, https://play.google.com/store/apps/details?id=com.gamedavinci.ludo, https://store.steampowered.com/app/1455840/ (visual reference only); emphasize branching routes, same-device play and reliable resume rather than live services. Taters: https://store.steampowered.com/app/25990/ (indirect control), https://store.steampowered.com/app/1700870/ (colony survival), https://store.steampowered.com/app/1121640/ (distinct premise); prioritize understandable autonomous decisions, emergent cultures and performance. Phosphor: https://soweto.itch.io/moltron and https://cgixe.itch.io/troml; Sector: https://tc-arcade.itch.io/neon-tanks and https://store.steampowered.com/app/1029760/; emphasize operations/endurance and pilot/mech tactics respectively, reliable controls and replay over feature inflation. Grid Hunt: https://play.google.com/store/apps/details?id=com.seganiko.minesweeper, https://play.google.com/store/apps/details?id=com.proxgame.obscura, https://play.google.com/store/apps/details?id=com.pascualgame.lostmines, https://play.google.com/store/apps/details?id=com.exceptionullgames.finders.sweepers; expedition meaning and progression alongside classic puzzles. Individual reviews illustrate ads, readability and lost-game concerns but not prevalence. No claim market gap proven or unique. Retain provisional USD hypotheses Sudoku/Word Search/Sector 1.99, Crossroads/Grid Hunt 2.99, Phosphor .99–1.99, Taters 2.99–4.99; only sampled word-game prices directly verified in this pass, not comparable valuation for every product. Free betas and explicit commercial approval unchanged. No app changes, purchases, storefront mutations or new marketing infrastructure. Next review existing weekly analytics results if accessible; distinguish public discovery from private traffic/sales. No new automation.

## GROW-07 — First weekly analytics review (2026-11-30)
Reviewed recovered summary of Spudacus Weekly Analytics #01, report Nov30, baseline Nov25 (existing Monday automation; no new task). Report observations: four public itch titles including excluded Rovers, three active promotional titles; cached profile 2 followers and 12 community posts; three Sudoku Reddit posts, two newly located with displayed +2/+1 scores; no newly published titles or new reviews found within search scope. No newly found YouTube/written/gaming coverage reported. Historical Phosphor jam 9th overall, 3.50/5 from four ratings; historical feedback performance/controls/audio; Taters feedback influence/tutorial/decision clarity. Strongest signal is release activity (Taters Alpha0.12) and Sudoku discovery, not proven audience growth. Recovered report summary, not fresh independent source revalidation or full private dashboard. Public search observations, cached counts and historical ratings are not downloads, traffic, unique players, conversions or representative opinions. Private itch page views/downloads/browser plays/referrers, purchases and net revenue unavailable unless owner supplies them; do not infer zeros. For future weekly reviews compare like-for-like dates and source freshness; track verified public releases, follower counts where available, newly located independent coverage/feedback and practical actions; distinguish no result from no activity. Prioritize Sudoku release reliability/co-op messaging, Taters Alpha0.12 feedback, Crossroads/Word Search launch readiness and Phosphor performance when resumed. No paid ads, analytics SDK, extra automation, mandatory weekly manual report or new scope. No app/store/site changes. Next GROW-08 commercial release decision framework using actual accepted build and storefront evidence; no final prices or sales forecasts.

## GROW-08 — Commercial transition and initial growth closeout (2026-11-30)
Use existing COMMERCIAL_READINESS.md seven gates and release receipts, not a duplicate scorecard. Itch remains free beta/demo/browser discovery; Amazon free Sudoku Fire publishing pilot; Google Play potential paid Android distribution, Steam optional later desktop evaluation, website shared discovery/support/privacy. No mandatory paid release for any title. Preserve existing installations, promised access, saves and compatible updates; free itch beta does not automatically grant paid Play entitlement. Do not remotely disable beta, damage progress or force migration to drive purchases. Decide Play pricing before first offering, including testing-track implications; official pricing guidance https://support.google.com/googleplay/android-developer/answer/6334373 rechecked Nov30, free-to-paid generally unavailable same listing. Service-fee guidance https://support.google.com/googleplay/android-developer/answer/112622 and updated regional/program guidance https://support.google.com/googleplay/android-developer/answer/16954621 rechecked; no universal 15% assumption. Illustrative proceeds formula gross price times paid units less assumed storefront fee, excluding refunds/taxes/FX/costs; not forecast. Existing provisional prices unchanged, no final approvals. Record actual financial results privately; reinvest only actual available proceeds after obligations/reserves, no fixed allocation or household reliance. GROW-01–08 initial strategy complete within planning scope; execution now product-driven: Sudoku Beta4/Amazon pilot, Crossroads and Word Search public beta acceptance, existing website synchronization and Monday analytics, revisit Play/business formation when real need. No new infrastructure, account, paid release, application/store changes or automation. Outstanding privacy, signed artifact, hardware, rights and platform requirements remain release-specific gates. Owner controls resumption of Word Search and Phosphor after temporary Work hold. 


## PORT-46 — Voluntary development support (owner direction, 2026-12-04 ET)

Owner established a portfolio-wide Ko-fi account, display name Spudacus // EPS, profile https://ko-fi.com/edenpractical_spudacus, generated support destination https://ko-fi.com/T1B62BSQCS. Owner supplied both links and embed examples; independently verify destination equivalence, payment readiness and current provider terms before activation. Profile artwork selected by owner: stencil-style potato developer with EPS cap, mug and laptop. Owner wants reusable casual mascot art, not repeated heavy branding or glossy AI-looking graphics; exact master asset transfer/approval for website reuse remains separate. No new umbrella EP logo approved; existing EPS identity preferred. Ko-fi setup discussed: Coffee, suggested $3, minimum $1, Tip wording, monthly optional not default, Standard; screenshots are setup evidence, not payment verification. No credentials or private payment data belong in GitHub.

### Intent and scope

Make voluntary support easy to find across every website page, not only the footer. Use METT-TC: vary wording, location, format and visual treatment by project, audience and context. Personal first-person hobby developer voice, light coffee humor, no corporate fundraising or guilt. Support is always appreciated, never expected. No feature entitlement, forced payment, advertising, intrusive prompts, recurring default or promise of tax-deductibility. ECC is a strong candidate for free software plus optional support; this does not authorize a release or fix a permanent price for every product. Existing commercial and release gates remain intact.

### Supplied integration examples (reference only, not activated)

Direct Markdown badge:
```markdown
[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/T1B62BSQCS)
```

Floating widget:
```html
<script src='https://storage.ko-fi.com/cdn/scripts/overlay-widget.js'></script>
<script>
  kofiWidgetOverlay.draw('edenpractical_spudacus', {
    'type': 'floating-chat',
    'floating-chat.donateButton.text': 'Tip Me',
    'floating-chat.donateButton.background-color': '#794bc4',
    'floating-chat.donateButton.text-color': '#fff'
  });
</script>
```

Tip panel:
```html
<iframe id='kofiframe' src='https://ko-fi.com/edenpractical_spudacus/?hidefeed=true&widget=true&embed=true&preview=true' style='border:none;width:100%;padding:4px;background:#f9f9f9;' height='712' title='edenpractical_spudacus'></iframe>
```

Owner also supplied screenshot of image badge linking to generated destination, with image https://storage.ko-fi.com/cdn/kofi3.png?v=6. Prefer local HTML/CSS button and direct link for default; remote badge image also makes third-party requests. Raw snippets above are examples, not production-approved code. Verify actual embed endpoint, preview parameter, accessibility, CSP/security, mobile sizing and provider behavior before use. Any iframe or floating third-party script must be deliberately activated, not loaded automatically; assess script access to page context and prefer isolated iframe or direct link if safer. Preserve direct fallback. No payment SDK, tracking or automatic network calls in installed software.

### Website coverage and proposed copy

| Page | Suggested placement | Draft message |
| --- | --- | --- |
| Home | Visible support section or locally rendered floating link | A lot of little ideas, a lot of late nights, and probably too much coffee. |
| Spudacus | Visible directory support link / optional floating treatment | Help fuel the next game, questionable idea, or late-night bug fix. |
| Solutions | Visible directory support link / optional floating treatment | Practical software, powered by curiosity and caffeine. |
| Designs | Near merchandise links | Help fuel the next creative experiment. |
| About | Personal support section, optional activated tip panel | Between work, family and late-night development, coffee has become a pretty reliable teammate. |
| GridMates | Themed directory button | Good puzzles. Good company. Good coffee. |
| Sudoku | Near itch.io action | Solving bugs takes a little more than filling in the missing numbers. |
| Word Search | Themed button | I can always find the word COFFEE. |
| Grid Hunt | Themed button | Every expedition needs supplies. Mine usually include caffeine. |
| Crossroads | Themed button | Every journey needs a rest stop. Mine has coffee. |
| Sector Rebound | Themed button | Keep the ricochets bouncing and the coffee flowing. |
| Operation Phosphor | Near Play on itch.io | The light trails run on energy. The developer runs on coffee. |
| The Last Taters | Near Play on itch.io | The taters have their garden. I have my coffee pot. |
| Eden Comms | Modest link away from safety/communications | Keeping the connection alive, one cup at a time. |
| Support | Separate optional tip panel or link, never tied to help | Helping me squash bugs and refill my coffee is always appreciated. |
| Privacy | Simple unobtrusive link | Optional support; prioritize clear privacy information over jokes. |

Future dedicated pages: Eden Inventory — Coffee is one item I can't afford to run out of. ECC — My computer diagnostics are running fine. My caffeine levels could use some maintenance. Space Buddies — Every spaceship needs fuel. So does its developer. These are proposed copy, not required verbatim. Keep page-specific colors, readable focus/contrast, clear external destination, no obstruction of primary actions. All 16 existing pages should have an appropriate support affordance. Optional universal line: Always appreciated, never expected. No new product pages solely for tipping.

### Application adoption

ECC About/Home first candidate; Eden Inventory About/Settings; Eden Comms About only and isolated from communications; Taters and Space Buddies menu/credits; Phosphor menu; Sector Rebound menu/About; GridMates About/Settings where appropriate. These are proposals, not automatic rollout. Use explicit external browser link with optional support label, no payment SDK, no WebView dependency, no diagnostics, personal data, saves, credentials or communications attached. Offline use must remain unaffected. Assess audience, child-directed commercial restrictions, platform-specific Google Play/Amazon/itch/PC rules and exact product privacy notices at each distribution gate. No change to existing app code or store submissions in this handoff.

### Privacy and acceptance

Existing website privacy policy says no direct payments/ads/analytics and optional external widgets deliberately activated. Draft addition: This website provides optional links and support features through Ko-fi. Contributions are entirely voluntary and not required to access projects. When you choose to open Ko-fi or activate an embedded support feature, Ko-fi and its service providers may process browsing information, cookies and information you provide. Payments are handled externally. Ko-fi's own privacy policy applies. Verify current provider policy, actual network behavior, any creator access to supporter details and retention/support procedures before publishing exact wording. Preserve existing itch behavior, generated DEVLOG-NEWS blocks, routes and sitemap; no new tracking, recurring automation or hosting infrastructure.

PORT-46A shared direction documented; B verify destination and payment readiness; C implement local themed support links; D selectively evaluate opt-in widgets; E update privacy and run existing integrity/browser checks plus link/activation/no-request/mobile/keyboard regression checks and actual deployment verification; F document reusable app guidance, adopt individually only after appropriate review. Use exact-head evidence and owner visual acceptance. Keep financial records private. Do not process a real test payment without owner authorization.

Owner requested a separate chat for implementation. This checkpoint records the entire agreed direction and supplied public integration references; it does not implement live buttons or authorize release, payment/account changes, new policies, or product modifications. Return current central workstream to PORT-45F consolidated website/organization acceptance independently.
