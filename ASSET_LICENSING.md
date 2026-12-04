# BUS-02 — Intellectual property and commercial rights v1.0

Status: shared development standard, 2026-11-25. Establishes evidence and review gates, not legal clearance, trademark registration, a new software license or business formation. US-oriented baseline; verify other jurisdictions and platform terms before distribution.

## Rules for every project
Record provenance when adding artwork, icons, fonts, audio, code, dependencies, puzzle dictionaries, datasets and promotional assets. Follow ARTWORK_PIPELINE.md for original bytes, transformations and hashes. Rights verification is separate from visual approval and technical integrity. Free distribution still requires lawful rights; payment is not the first rights gate.

Use the [asset rights register template](templates/ASSET_RIGHTS_REGISTER.md). Group assets only when their source, applicable terms and use restrictions match; retain individual paths or a manifest. Record unknowns explicitly. Keep private contracts, receipts, account details and sensitive prompts outside public repositories; use sanitized evidence references.

## Rights review
- Original human-created work: record actual creator, dates, contributions and any employer, collaborator or contractual ownership restrictions. Do not assume an organization owns rights merely because it hosts the repository.
- AI-assisted work: record provider, tool/model if known, generation date, applicable plan and terms at generation, source inputs, human edits/selection/arrangement, and provenance IDs. Check commercial-use and redistribution terms, third-party rights and trademark conflicts. Permission to use an output is not proof of exclusive copyright. Under US Copyright Office guidance, human-authored expression may qualify even in AI-assisted works, but purely AI-generated expression does not qualify merely because it was prompted. Do not claim registration or exclusive ownership without a basis.
- Third-party code, libraries and engines: inventory direct and relevant transitive dependencies and versions, retain license texts/notices, check distribution and source/offer obligations, compatibility and commercial use. Copyleft is not inherently a ban on selling software; evaluate obligations against the intended distribution model. Escalate unknown or incompatible terms.
- Fonts, images, audio, words/datasets: distinguish embedding, redistribution, modification, commercial use and attribution rights. Public availability, purchase or a free download is not permission for all uses. For music check composition and recording rights separately; for dictionaries and puzzle datasets check source terms and selection/compilation rights.
- Public GitHub repositories: public visibility is not a blanket open-source license. Preserve existing licenses and third-party notices. Do not add, remove or change a project license without explicit owner approval and rights review; consider GitHub platform terms separately.

## Brand and naming
Spudacus, GridMates, Eden Practical, EPS, EPD and product names/logos are working identities, not verified registered marks. Before expanding public use or investing heavily in promotion, screen exact and similar names and designs for related goods/services. Search USPTO federal applications/registrations, state resources, internet, storefronts and relevant common-law uses; record dates, queries, findings and unresolved risks. Escalate credible conflicts for qualified trademark advice. A domain, GitHub name, store listing or LLC name does not establish clearance. No registered trademark symbol without applicable registration.

## Gates
Now: preserve source evidence, inventory existing assets incrementally, check new additions before incorporation. Unknown rights may be investigated in isolated internal work but do not assume internal use itself is authorized.
Before any public beta/update: review distributed assets and dependencies, required notices, AI disclosures and material brand conflicts; quarantine/replace unresolved material lacking a defensible rights basis. Existing releases with discovered issues require prompt triage, not automatic deletion.
Before paid release: repeat against exact release inventory; resolve outstanding commercial-use/redistribution restrictions, confirm owner/publisher authority, contributor agreements where needed, license obligations and appropriate trademark review. Document actual evidence, not blanket clearance. Obtain owner approval and legal advice when uncertainty is material.
Before Google Play: recheck actual platform terms, listing rights, developer identity, AI disclosures where applicable and territorial restrictions.

## Authoritative starting points
- US Copyright Office, copyright basics: https://www.copyright.gov/what-is-copyright/
- US Copyright Office, AI guidance and report: https://www.copyright.gov/ai/
- USPTO, comprehensive clearance: https://www.uspto.gov/trademarks/search/comprehensive-clearance-search-similar-trademarks
- GitHub, repository licensing: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository

## Handoff
Report rights inventory status, material unknowns, evidence references, required notices and next actions. No filing, license selection, paid release or legal representation is authorized by this document. Existing security, signing and release gates remain unchanged.

## Release-specific rights receipt (BIP-04.02, 2026-11-27)
Use [release rights receipt](templates/RELEASE_RIGHTS_RECEIPT.md) with the existing asset register and release checklist. Reuse exact-version evidence where terms and use match; inspect resolved runtime dependencies and actual packaging, not just declared libraries. Preserve required notices and private entitlement evidence. No automatic license change or distribution authorization.

## Portfolio adoption (BIP-05, 2026-11-27)
See [portfolio rights adoption](PORTFOLIO_RIGHTS_ADOPTION.md) for project-specific existing evidence and remaining gates. Reuse existing product registers and receipts; product chats own exact-release execution. Keep private evidence out of public repositories. No automatic license or visibility changes.

## Shared asset protection (BIP-06, 2026-11-27)
See [shared asset licensing boundaries](SHARED_ASSET_PROTECTION.md) for the existing MIT grant, inspected branding/audio evidence and proposed prospective separation of tools and creative assets. Preserve existing grants, paths and notices. No license amendment, asset move or visibility change authorized. Private ownership evidence remains access-controlled.

## Owner declaration — portfolio asset sourcing (2026-11-29)
Owner confirms artwork and related visual assets have been created using ChatGPT, music using Suno Pro, and fonts selected through ChatGPT-assisted research for lawful use. Owner also confirmed the six Cozy Puzzle tracks were generated and downloaded during active Pro using own prompts, not remixes of other users' songs. Treat this as a reusable owner provenance declaration, not independent verification of every asset, historical provider terms, font licenses, input rights or copyright exclusivity. Retain asset-specific manifests and verify actual license conditions, notices and release contents; exceptions/new sources require review. Do not repeat the same general sourcing question across projects. No distribution authorization or license amendment.

## SCOUT-08E — Provider terms and readable credits (2026-11-29)
Current official references reviewed: https://openai.com/policies/terms-of-use/ (output ownership as between user and OpenAI to extent permitted by law, subject to terms and third-party rights); https://help.suno.com/en/articles/9601665 (paid download rights), https://help.suno.com/en/articles/2416769 (paid creation rights), https://help.suno.com/en/articles/2425729 (no automatic retroactive licensing), https://help.suno.com/en/articles/9604993 and https://help.suno.com/en/articles/2871105 (remix/extension qualifications); https://apache.org/licenses/LICENSE-2.0.html (section 4 redistribution obligations). Current guidance supports owner-confirmed sourcing approach; historical applicable terms, asset-specific inputs and entitlement evidence remain distinct from independent clearance. Proposed lightweight Credits & Licenses entry within existing About/settings, offline readable notices bundled in exact artifact, attribution and truthful AI assistance disclosure, no new main-menu clutter or external service. Include actual font license texts/copyright and exact shipped dependency licenses/NOTICE as applicable; do not apply generic Apache text as blanket clearance or change project license. Preserve existing notices. Adoption by product chats at normal release milestones; no code changes authorized here.

## EC-I18F — Reusable resolved dependency evidence (2026-12-04)

Reference implementation: [Eden Comms frozen 10159 license inventory](https://github.com/EdenP-Development/Eden-Comms/blob/main/docs/evidence/internal-10159-license-inventory.md) and [native reconciliation](https://github.com/EdenP-Development/Eden-Comms/blob/main/docs/evidence/internal-10159-attribution-draft.md). Apply proportionately (METT-TC) to projects with third-party dependencies, using existing tooling and release checkpoints rather than rebuilding accepted artifacts solely for paperwork.

1. Pin source and delivered artifact identity; collect exact resolved runtime coordinates by variant, separate test/build tooling and dependency platforms.
2. Record actual artifact hashes, Maven or equivalent license metadata, original LICENSE/NOTICE and copyright files including nested archives; missing metadata remains unknown until corroborated. Multiple license declarations require scope review, not automatic choice.
3. Compare resolved inputs to actual packaged components, including native binaries where applicable. Report exact hash matches and unresolved discrepancies; graph inventories are not automatically shipped SBOMs.
4. Screen exact versions for known advisories, record scope/date/findings and remediation evidence. Zero matches is not security clearance.
5. Preserve original notices and evidence privately where necessary; verify independent restored hashes and archive integrity. Supply readable release-specific licenses/attribution offline where appropriate, consistent with SCOUT-08E. Keep project license decisions separate and owner-approved.

Eden Comms demonstrated 142 debug/138 release coordinates, 12/12 packaged native binary hash matches, and private archive restoration. Exact bundled libyuv revision and Java/Kotlin packaging reconciliation remain open; this is an evidence workflow, not legal certification or mandatory Android tooling for all projects. No runtime changes, license amendments or publication authorization.
