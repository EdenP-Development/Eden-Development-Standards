# EdenP Development organization transition

Owner created https://github.com/EdenP-Development and authorized ChatGPT for all organization repositories. SudokuTogether transferred successfully; read/write access and post-transfer signing and unsigned build workflows passed. Other repositories must be checked individually; do not assume transfer. Shared standards has now transferred to EdenP-Development/Eden-Development-Standards; organization ownership and connector read/write permissions verified. Use https://github.com/EdenP-Development/Eden-Development-Standards as the canonical location.

Use dedicated organization Actions secrets restricted to the applicable repository. Existing per-repository secrets and public QA signing identities must be audited and preserved where appropriate; do not overwrite existing credentials or automatically generate a replacement. Verify certificate and private-key operation in trusted workflows. Never commit credentials to public Git. Owner-controlled private backup and independent recovery copy remain recommended and existing signing custody requirements apply; organization secrets cannot be read back. No dedicated vault product is necessary.

Itch.io is public development/beta testing; preserve compatible beta updates and saves where practical. Google Play is a distant separate release decision, not an immediate beta gate. No promised cross-channel progress continuity; separate final identity may be chosen. Early supporter rewards remain a future concept. Keep infrastructure proportionate. Owner handles account actions; assistant handles engineering and verification.

Reference working Sudoku signing preflight: https://github.com/EdenP-Development/SudokuTogether/actions/runs/45479430913. This verifies credentials, not a published signed APK. See APP_REGISTRY.json for non-secret channel status.

## Shared publishing and privacy documentation
Maintain shared privacy policy templates, app-specific disclosures based on verified data practices, third-party attribution, publishing guidance, design standards and QA guidance here as needed. Public policy hosting via GitHub Pages is a future option, not yet configured. Do not publish generic policies as accurate app disclosures without auditing actual behavior. Never store private signing credentials here.

## The Last Taters transfer — 2026-11-27
Owner completed transfer to https://github.com/EdenP-Development/the-last-taters. Same repository ID 1403738770, private visibility, seven pre-transfer branch heads and read/write permissions verified; historical runs visible and runtime unchanged. Actions settings, tags, secret scopes and independent restore pending. Browser-first itch.io, eventual PC and Play channels; no new signing identity or public release.

## Operation Phosphor transfer — 2026-12-01

Owner transferred to https://github.com/EdenP-Development/Operation-Phosphor. Repository ID 1399282898, private visibility, admin/read/write access, main and active feature/mobile-menu-ux branch heads and prior documentation preserved; historical Actions and unexpired Preview artifact metadata verified. Product handoff 6e16ce9cdadc1865fe3eb065a746be7c54da310b records evidence. New organization-context builds, secret/runners/policy and independent archive retrieval remain pending. No package/signing/runtime/publication change. Browser-first, Android and future downloadable PC; progressive Godot preparation.
