# Public website maintenance contract

## Product privacy presentation — shared public standard (2026-12-14)

Maintain the comprehensive 23-topic internal privacy review framework, but organize public notices into readable, product-appropriate sections. Use the Sudoku public notice as the visual reference: common stylesheet, responsive policy layout, version/effective date, introductory summary, linked contents, accessible data inventory with information/purpose/storage and recipients/retention columns, consistent publisher/contact/footer and canonical metadata. Combine related topics without losing disclosures; omit inapplicable features rather than copying product-specific claims. Preserve existing public fragment links when reorganizing. Sector Rebound public policy revision 5254e9d implements this approach; verify CI and deployment separately. No mandatory retroactive rewrite of other products.

## WEB-M41 — Current maintenance baseline (2026-11-30 ET)

Technical closeout verified: 16 public pages, 151 browser cases, 32 live route/alias checks and two exact discovery-file checks passed; see CONTINUE_HERE.md for pinned receipts and remaining owner visual review. Routine product releases and supported devlogs do not require website edits. Change only for concrete public needs or corrections. Keep existing recovery history and tests; no new recurring audits, infrastructure or feature milestones. Preserve independent creator voice, separate About page and proportionate project-specific presentation. Search inclusion and product-level approval remain separate.

## WEB-M37 — Context-driven public presentation (2026-11-30 ET)

Owner emphasizes METT-TC as an internal analogy: adapt execution to objective, circumstances, audience, risk and resources. Consistent values do not require identical treatments, layouts, documentation or testing depth. Choose what fits, when it fits and why; preserve mandatory safeguards. The public Ten Principles of Eden retain the approved names and motto, with concise personal wording and a flexible introduction. Present them on the dedicated About page (WEB-M39 owner-approved); keep the homepage concise and avoid uniform content requirements. Do not turn principles into corporate branding or a rigid checklist.

## WEB-M36 — Independent creator voice (owner direction, 2026-11-30 ET)

Eden Practical is the personal portfolio of an independent hobby developer, not a company or development team. Use natural first-person singular when speaking as the creator, neutral wording for product facts and clear, proportionate privacy/support language. Credit the owner's wife as a playtester and source of feedback without implying a formal team. Avoid corporate jargon, inflated expertise, self-deprecation, cheesy slogans, filler paragraphs and unnecessary rewrites. Preserve accurate availability, safety, privacy and feature distinctions. AI-assisted development is a workflow tool, not the portfolio identity; if relevant, describe its use for speed alongside owner-directed design, review and testing, without unsupported expertise claims or comparisons to other developers. No need for a homepage AI statement. Preserve generated devlog blocks verbatim; do not rewrite historical external titles. Apply this voice to future public copy, not a mandatory rewrite of internal engineering documentation.

## WEB-M35B — Maintaining the verified website baseline (2026-11-30 ET)

Use the existing hub, Cloudflare Pages and itch.io. Do not create a new website repository or duplicate game downloads.

| Public change | Required website action |
|---|---|
| New itch.io devlog | Existing six-hour synchronization handles the supported feeds; inspect failures only when needed. |
| Sudoku update | Verify the same project storefront remains valid; review platform requirements and copy only if changed. |
| New Taters or Phosphor playable release | Existing direct itch.io game link remains valid; update the website only if public availability, URL or material advertised features change. |
| New merchandise | Existing Redbubble shop link needs no catalog edits. |
| New game | Use existing game-page theme tokens and directory card conventions; choose colors and approved artwork appropriate to the actual game. Preserve accessibility and accurate availability. |
| Product privacy/support change | Coordinate exact release evidence and approval under PRODUCT_PRIVACY_READINESS.md. |

Keep external content optional and direct links available. Browser games are played directly on itch.io; do not reintroduce release-specific playable embeds without owner approval. Preserve DEVLOG-NEWS generated blocks and cache ownership. Use existing integrity and browser checks (151 browser cases at WEB-M41 technical baseline); inspect exact revision and Cloudflare deployment. Minor reversible visual updates may go straight to main per owner preference; isolate substantial or risky changes as appropriate. No mandatory Codex review until quota returns; document missing review. A live route check does not establish search-engine indexing, accessibility certification or gameplay/save compatibility.

## PORT-WEB-26 — Search discovery checkpoint

PORT-WEB-26 (2026-11-28): Owner continued explicit search-discovery milestone. Atomic public commit e516472d3865db9e7f84108397d99c631eec9ed2 changes 15 page robots directives to index,follow, publishes exact staged sitemap and robots.txt in website/public, updates existing offline and live audits and makes live audit dispatch-only to avoid racing Cloudflare deployment. Commit diff and key-file readbacks verified. Integrity 46208831163 and browser 46208831182 in progress at inspection; production deployment, HTTP headers, live sitemap/routes and actual search inclusion remain unverified. Next verify existing CI and actual deployment, run live audit after deployment, then normal maintenance. No design, game, store, paid service or product privacy approval changes.

## PORT-WEB-22 — Owner-directed lightweight support (2026-11-28)
Owner explicitly chose itch.io public comments for ordinary game feedback and deferred a dedicated support inbox, contact forms, helpdesk and paid support services. A dedicated inbox is no longer a blanket website launch gate. Public comments are not suitable for confidential or personal information; applicable private-contact, privacy, security and storefront requirements remain release-specific gates and must be resolved when required. Keep accurate visitor privacy and installation guidance. Next: final visual/content review and explicit indexing authorization; no new infrastructure. This supersedes earlier blanket contact prerequisites, not actual mandatory obligations.

For all Eden Practical project chats. Product development remains independent; the website is an evergreen public directory, not a live CI dashboard.

## When to update
Changed public availability, public URL, new platform, approved public artwork, material changes to advertised features or support/privacy terms. Routine updates on an existing itch.io listing need no manual website edit. Internal QA, refactors, draft branches and experimental features do not require website edits.

## Release handoff
Record product name, public channel and exact URL, public release stage, supported platform, release receipt, date verified, approved artwork source and any changed privacy/support information in the product handoff. Send a concise update to the central portfolio registry. Verify actual storefront availability; do not infer it from a GitHub tag or signed QA artifact. Keep private source and unpublished details out of public records.

## Website maintenance
Read website/CONTINUE_HERE.md and fresh main in EdenP-Development/Eden-Development-Standards. Keep public output in website/public; update existing QA and handoff files when warranted. Keep unrelated concurrent changes; use current parent/tree and compare-and-swap ref update, retry by rereading on conflict. Preserve authorized index,follow on production public pages after PORT-WEB-26; keep review/draft pages out of deployment. Use stable URLs and broad labels, no internal build numbers. Verify changed local references and actual Cloudflare production revision after commit. Record evidence and limitations in website handoff. No app/storefront publication is authorized by this procedure.

## Curation
Rovers of Fortune is explicitly excluded by owner direction. Public listing alone does not warrant inclusion. New projects need public suitability and owner direction; existing private repositories are not an obstacle to accurate coverage of already public games.

## Public integrity verification
Before publication run `python -m unittest discover -s website/qa -p test_audit_public.py -v` and `python website/qa/audit_public.py`. Review exact-revision Public website integrity CI. This is detection only; automatic Cloudflare deployment is independent. Use the existing post-launch checks and run the live route audit after material route/discovery changes or when diagnosing a concrete issue; manual dispatch remains available.

## Privacy handoff
Use [portfolio privacy readiness](PRODUCT_PRIVACY_READINESS.md) for public-safe release coordination and the existing project data-handling template for detailed evidence. Product notices require exact distributed-release verification and owner approval before publication.

## PORT-WEB-20 — Scope alignment (2026-11-28)
Product teams own exact release evidence and proportionate QA; the website consumes verified handoffs and approved notices. Existing drafts and browser harness retained; further harness expansion deferred until a real product need. Do not treat all portfolio privacy reviews as a blanket website indexing prerequisite; actual applicable privacy/support requirements and owner approval remain mandatory. Follow the practical closeout in website/CONTINUE_HERE.md. No policy approval or publication authorized.

## PORT — December presentation baseline and maintenance boundary (2026-12-13 CT)
Preserve the production presentation revision 6915032 (deployment b1c3510e-f5ea-48b1-b223-ec524f239190, success). Exact corrected checkout 32547f4 passed all 102 browser cases, theme/optional embed checks and integrity. This is not direct live visual approval. Reuse ARTWORK_PIPELINE.md section 11 for directory artwork, preserve existing adaptive masks, and keep storefront prices evergreen. Routine development, APK builds and version increments are not website tasks; update only when actual public availability, URL, material features, approved artwork or required privacy/support changes. Use existing devlog synchronization and existing CI; no additional recurring maintenance or infrastructure. Defer missing masters and Space Buddies art until useful authentic assets are available. Keep public listing verification distinct from APK identity and physical acceptance; retain Rovers exclusion. See CONTINUE_HERE.md for outstanding exceptions and production evidence.

## PORT — Shareable development catalog (2026-12-14)
Owner directs inclusion of active shareable game projects even before release, using honest short in-development cards when no approved artwork or public download exists. Keep private/excluded games entirely off public pages, and retain Rovers exclusion. Repository visibility alone does not grant public suitability. Keep unclassified legacy projects and idea backlog out until scope is established; no promised dates or unimplemented features presented as available. Separate available games, collection navigation and in-development cards. Promote cards only with actual release evidence.

## PORT — Development history and creator voice (2026-12-14)
Owner wants visitors to see the human development process and upcoming projects. Use stable month/year documented milestones with evidence; distinguish original prototypes, resumed projects and public releases. Never infer uninterrupted development or exact start from repository creation. Use natural first-person creator voice and preserve generated devlogs. Dates do not require routine updating; only correct when better evidence or material milestones warrant. Keep excluded projects and private implementation details out of the public catalog.
