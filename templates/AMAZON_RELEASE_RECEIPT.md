# Amazon release receipt — Operation Storefront Scout

## Console submission and review record
Record APK nickname, DRM, saved device count, validation errors and resolution (or unknown), rollout, exact submission timestamp/timezone, estimated publication date, actual review result, feedback/fix/resubmission, public listing and store-installed verification as separate fields. See AMAZON_APPSTORE_READINESS.md for observed sequence. No submission implies approval.

Fill per exact candidate. Pending is not passed. Reuse master RELEASE_CHECKLIST.md, rights receipt and data handling register; no duplicate evidence. Keep account identifiers, contact details, tester data and raw console captures private.
Product / channel / date / reviewer:
Source SHA / artifact SHA256 / package / versionCode / versionName / signer:
Prior Amazon baseline (or first release):
Owner-approved pricing, countries, actual audience:
## Gates
- [ ] SCOUT-01 exact release identity, durable archive, rights, signing/DRM decision and cross-store continuity risks.
- [ ] SCOUT-02 physical Fire model/OS, device filters, manifest/ABI/SDK, install/launch, gameplay, offline, audio, LAN, layout and saves. Record tests and limits.
- [ ] SCOUT-03 metadata, actual screenshots, 512/114 transparent icons, support, pricing/regions.
- [ ] SCOUT-03 rating questionnaire: realistic violence, cartoon violence, drugs, nudity, sex, intolerance, profanity each None/Moderate/Strong; educational purpose Yes/No; accounts/personal information, ads, gambling, location, UGC or user communication each Yes/No. Record answer and evidence individually.
- [ ] SCOUT-03 audience/child-directed, UGC safeguards/applicability, regional age verification, privacy labels, actual data deletion, stable policy URL and in-app notice where required; review live policy links.
- [ ] SCOUT-04 exact approved upload, validation, device selection, reviewer instructions and release notes.
- [ ] SCOUT-05 invited LAT, store-installed artifact identity and actual functional tests where applicable.
- [ ] SCOUT-06 mandatory gates closed and explicit owner authorization, submission/review outcome.
- [ ] SCOUT-07 listing/download/installed version and certificate, privacy/support links and archive.
- [ ] SCOUT-08 AAR: dates, review findings, fixes, costs, available analytics, reusable lessons and separate Play gaps.
## Decision
GO / HOLD / Beta 4 remediation:
Evidence references / unresolved issues / next owner action:
No automatic submission, pricing, key transfer or release authorization.

## Export compliance and release controls
- [ ] Document exact candidate cryptographic functions, applicable export classification/authorization and destination review; owner certifies only with adequate basis.
- [ ] Record installed certificate, supported-device selection after upload, optional scheduling/timezone, reviewer instructions (4000-character console limit observed) and final review authorization. Fire OS APK/AAB or Vega VPKG only as independently supported.
