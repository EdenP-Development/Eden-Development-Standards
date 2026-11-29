# Operation Storefront Scout — Amazon Appstore publishing playbook v1.0
Reviewed 2026-11-28. Reusable Fire tablet-first process. Sudoku Beta 3 is the pilot; Beta 4 may address actual blockers. Amazon is a limited learning release, not a commitment to ongoing parity or paid marketing. Google Play remains separately gated. No upload, signing change, submission or publication authorized by this guide.

## Sources and scope
Owner supplied a six-page App Setup console export, eight two-page policy printouts (COPPA, User Data Privacy, FAQ, Additional Distribution, Content, Restricted Content, IP/Deceptive Behavior/Spam, Privacy and Security) and the rating questionnaire text. Policy printouts duplicate partial scroll views; they are not complete policy copies. Console export is private evidence; do not commit its IDs, contact details or original PDFs. Official live references reviewed below supplement the excerpts. Recheck current rules, agreement, console and regional obligations at every release.

## SCOUT-01 — Release intelligence
Use RELEASE_CHECKLIST.md, APP_REGISTRY.json, ASSET_LICENSING.md, PRIVACY_STANDARDS.md and templates/RELEASE_RIGHTS_RECEIPT.md. Record exact source, APK/AAB hash, package, version, signer, target/min SDK, ABI, previous channel baseline, owner acceptance and durable backup. Reconcile newer owner-reported releases with stale handoffs; no QA/unsigned binary submission. For first Amazon release record no previous Amazon baseline. Keep itch/Play signing identities intact; review Amazon signing choices, DRM and installed certificate before choosing. Cross-store install-over requires compatible package/certificate/version; never uninstall player data to bypass mismatch. Test backup/restore and same-channel updates.

## SCOUT-02 — Compatibility
Select Fire OS release track and actual supported Fire tablets; exclude Fire TV/Vega unless independently supported. Inspect manifest permissions/features, install location, target/min SDK, native 32/64-bit ABI if present, size, unsupported Google dependencies. Review device filtering after upload and deselect untested/incompatible models as appropriate. Physical device test required by presubmission guidance; record model/OS, cold launch, core game, settings, touch/rotation/layout/large fonts, offline, suspend/restart, audio, saves, LAN and failure recovery. Emulator evidence is supplemental. Remote physical farm is select-partner only; do not assume access. No purchase of hardware authorized.

## SCOUT-03 — App Setup / policy
General Information: actual product title, unique optional SKU, category/subcategory, truthful feature flags and languages; verify approved customer support contact (public-facing email/phone, optional website). Store Listing: localized title, short/long description, up to ten feature bullets, relevant keywords. Console capture limits title 200, short 1200, long 4000 characters; recheck live limits. Tablet images: transparent PNG icons 512x512 and 114x114, minimum three real screenshots PNG/JPG in portrait or landscape, accepted landscape dimensions 800x480, 1024x600, 1280x720, 1280x800, 1920x1080, 1920x1200, 2560x1600 (swap for portrait). Optional 1024x500 landscape promo PNG/JPG; optional max five videos, formats/rate per current console. Promotional illustrations are not gameplay evidence; verify exact build and avoid fabricated screenshots. Select free/paid and regions deliberately; no ads/IAP by default for this pilot.
Target audience is distinct from rating. All ages includes children; evaluate actual audience, visuals, activities, marketing and region-specific child age thresholds (under 13; under 16 EU/Australia/Japan under supplied policy; other local law may apply). Child-directed apps require age-appropriate content, applicable privacy law compliance, no Amazon advertising/Associates delivery to children or child-directed areas, only child-suitable SDKs for children's personal data. Do not restrict age solely to evade policy.
Content questionnaire: for each realistic violence, cartoon/fantasy violence, drugs/alcohol/tobacco, nudity, sex/suggestive content, intolerance, profanity/crude humor choose None/Moderate/Strong from exact content. Academic educational purpose Yes/No. Additional Yes/No: account creation or other personal information collected; advertisements; gambling; location detection/services; UGC or user-to-user communication. Record answers and rationale per release; do not copy Sudoku answers to combat games. Amazon determines rating. If UGC applies, content policy requires filtering, age verification, reporting/removal; restricted policy requires accepted content rules, reporting, moderation/action proportionate to content. Preset LAN chat does not establish exemption. Seek Amazon clarification for bounded communication if uncertain; no misleading declaration.
Privacy labels: inventory exact local and transmitted data, SDKs, persistent IDs, peer messages, network discovery, backup files, logs, storage, retention/deletion, permissions and egress. Anonymous data not linked to users is excluded from disclosure under cited policy; specified user-initiated expected transfers, processor and legal transfers may be excluded from third-party transfer definition, not automatically collection. If Yes to collection/transfer, policy URL and questionnaire required; personal data requires adequate policy in app and detail page, consent as applicable, minimization and lawful handling. Review account/data deletion guidance even when no accounts; explain actual local deletion/retention. Stable public product-specific privacy URL and approved contact are our release gate even if console optional. Review applicable US state age signal/parental consent/significant-change obligations and GetUserAgeData guidance at launch; do not assume API integration universally mandatory or add unnecessary identifiers. Review full current policies for IP/metadata, spam/deception, harmful/restricted content, region limits and developer agreement. Rights receipt required even for free distribution.

## SCOUT-04 — Console release details
Existing app -> App Setup -> Release Tracks -> Amazon Appstore/Fire OS -> release details (labels may change). Select correct release, upload only approved exact binary when separately authorized; record validation, package collisions, device support, signing/DRM settings, release notes, reviewer instructions (offline use, LAN two devices, no login), any required access and availability date. Review all warnings rather than bypass. Preserve screenshots of actual selections privately. No duplicate app listing simply to resolve a validation issue.

## SCOUT-05 — Controlled testing
Live App Testing is a separate test distribution process. With approval configure required fields and invited testers, record exact LAT artifact/installed certificate and supported devices; test install from store, gameplay, save/restore, offline, network and upgrade as applicable. LAT does not replace required physical testing or prove public approval. No real personal saves or secrets in reviewer materials.

## SCOUT-06 — Submission
Complete per-release receipt; obtain explicit owner authorization for exact artifact, countries, pricing, audience and disclosures. Submit via console; capture actual warnings, reviewer status and correspondence privately. Address real rejection reasons, not speculative requirements; retest affected evidence, increment version as needed. If Beta 3 materially blocked, route scoped work to Beta 4 without expanding feature scope unnecessarily. No public launch until mandatory gates satisfied.

## SCOUT-07/08 — Post-launch and AAR
Verify actual listing, intended device/region availability, download/install, certificate/version, save behavior and public privacy/support links. Record ASIN/public URL when available; preserve exact distributed artifact/receipt and update registry. Review developer analytics privately (downloads, available impressions, ratings, defects, review feedback); record dates/definitions, no invented metrics. Discoverability depends on relevance, engagement/reviews, price, personalization and Amazon placement decisions; use accurate evergreen metadata, no paid promotion required. Record actual steps, surprises, review turnaround, blockers, fixes, costs and lessons transferable to Play; Amazon approval never certifies Play compliance.

## Official sources (reviewed 2026-11-28)
- https://developer.amazon.com/docs/app-submission/submitting-apps-to-amazon-appstore
- https://developer.amazon.com/docs/app-submission/presubmission-checklist
- https://developer.amazon.com/docs/app-submission/add-store-listing-information
- https://developer.amazon.com/docs/app-submission/add-policy-and-compliance-details
- https://developer.amazon.com/docs/app-submission/add-release-details
- https://developer.amazon.com/docs/app-submission/appstore-privacy-labels
- https://developer.amazon.com/docs/app-submission/user-account-and-data-deletion
- https://developer.amazon.com/docs/app-submission/user-age-verification
- https://developer.amazon.com/docs/app-submission/faq-submission
- https://developer.amazon.com/docs/app-submission/update-published-app
- https://developer.amazon.com/docs/app-testing/test-criteria
- https://developer.amazon.com/docs/app-testing/live-app-testing-getting-started
- https://developer.amazon.com/docs/app-testing/live-device-interaction-physical
- https://developer.amazon.com/docs/policy-center/understanding-content-policy
- https://developer.amazon.com/docs/policy-center/restricted-content
- https://developer.amazon.com/docs/policy-center/privacy-children
- https://developer.amazon.com/docs/policy-center/privacy-security
- https://developer.amazon.com/docs/policy-center/user-data-privacy
- https://developer.amazon.com/docs/policy-center/intellectual-property
- https://developer.amazon.com/docs/policy-center/faq-policy
- https://developer.amazon.com/docs/policy-center/additional-distribution-policies
- https://developer.amazon.com/support/legal/da

Use templates/AMAZON_RELEASE_RECEIPT.md. This is practical research, not legal certification or authorization.

## SCOUT-04 console reconnaissance — 2026-11-28
Owner screenshots confirm unified Fire OS APK/AAB and Vega OS VPKG initial release, independent subsequent tracks, device targeting/staged rollout/scheduling and consolidated review. Fire-only pilot. Release details PDF pp1–2 shows App File(s), Appstore Certificate Hashes, supported devices locked until files uploaded, optional date/timezone and testing instructions (4000 chars), required export compliance certification, Submit for Review. No upload observed. Add mandatory release-specific export/import assessment: inventory cryptographic functionality (including platform APIs, authentication, confidentiality, backups, dependencies, DRM), determine applicable classification/authorization and destination restrictions before owner certifies. Free distribution does not establish exemption. Consult https://www.bis.gov/learn-support/encryption-controls and https://developer.amazon.com/docs/app-submission/faq-submission ; no classification or legal certification made. Eden Comms separate enhanced review. No automatic checkbox selection. Keep console IDs private.
