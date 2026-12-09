# Eden Practical new-project starter — v0.1
2026-11-30 / PORT-25. Owner direction: standardize the groundwork, not the experience. This is a fill-in launch template, not an executable scaffold or mandatory engine.

## 1. Product brief (required)
- Working title / family / creator attribution:
- Player or user need, intended experience and core loop:
- Distinctive art, audio, interaction and product identity:
- Initial platform / engine / language and rationale:
- Offline/network/account boundaries and data sensitivity:
- Smallest enjoyable/useful integrated prototype:
- Explicit non-goals and first acceptance criteria:

## 2. Foundation (required, proportionate)
- Repository owner, visibility, rights/license decision and source layout:
- Stable local IDs, data ownership and save/schema strategy (or N/A):
- Privacy, security and accessibility requirements:
- Build/run/test commands, toolchain versions and CI scope:
- Original asset provenance, private master storage and release asset manifest:
- Current handoff: use PROJECT_HANDOFF.md; keep only one authoritative product handoff.
- Recovery and release gates: DISASTER_RECOVERY.md, RELEASE_CHECKLIST.md, SIGNING_KEY_MANAGEMENT.md as applicable. Record the signing/channel plan at project start; provision and verify the dedicated internal Android identity before distributing any persistent test APK. Disposable local/CI fixtures may remain ephemeral.

## 2A. Distribution identity and signing (required)
- Intended channels and platform-specific package/bundle/product identifiers; mark unknowns and N/A with reasons.
- Internal/persistent testing versus disposable CI versus production signing plan; preserve existing channel identities.
- Android: dedicated product-specific internal signer, organization Actions secret names and selected-repository scope; owner-controlled encrypted primary and independently recoverable secondary copy; verified original certificate and private-key operation before first persistent test APK distribution.
- Other platforms: document applicable platform signing, publisher identity, store-managed signing/upload credentials or browser deployment identity; defer provisioning until the relevant persistent distribution gate, not the planning step.
- Registry and handoff: record public identifiers, public certificate fingerprint when verified, custody/recovery status and exact verification evidence. Never record private values or paths.
- Review [Signing key management](../SIGNING_KEY_MANAGEMENT.md). No automatic key generation, rotation, publication or forced migration.

## 3. Select reusable modules (optional)
Consult DEVELOPMENT_TOOLKIT.md for exact tested scope, rights and limitations. Record selected reference/revision, consumer adaptation, acceptance test, and reason for each selection. Candidates: safe persistence, upgrade preflight, deterministic generators, AI patterns, native visual QA, asset packaging, startup branding, settings/theme roles. Reuse recipes before extracting code. No automatic shared runtime, accounts, telemetry, engine, cosmetic parity or cross-app entitlement. Security-sensitive software uses its own threat model and stricter acceptance criteria; game patterns do not establish secure communication.

## 4. Creative direction (product-specific)
- Mood, art language, palette, typography, shape/motion, audio identity and reference sheet:
- Deliberately shared family elements, if any:
- Unique assets and approved reusable asset IDs/revisions:
- Original/master, editable source, runtime export and promotional variants:
- Rights, provenance, independent recovery and packaging evidence:
Use ARTWORK_PIPELINE.md and ASSET_LICENSING.md. Shared branding does not imply identical screens or gameplay. Preserve editable engine-neutral originals when practical; do not claim automatic engine portability.

## 5. First milestone
Initialize only approved repository/visibility and minimum viable platform tooling. Create a playable/useful vertical slice, test actual behavior, record limitations and next task in the handoff. Register product centrally when scope is established. Use existing templates only as needed; do not copy the entire hub into every repo. Defer storefront setup, production signing (until its separate channel gate), speculative infrastructure and optional features until warranted. No automatic publication or license selection.

## Exit
A new project is ready to develop when its product brief, technology choice, minimum structure, build/test path, data boundaries and first milestone are understood. This template itself does not establish implementation, CI success, release readiness or rights clearance.

Use the [creative resource catalog](../creative/README.md) for optional resource discovery. Record selected IDs/revisions and local mapping; consult canonical manifests, verify rights and bytes, and retain distinct product identity. No automatic library import.

For appropriate browser products, use the [stable Web Starter v1.0 adoption guide](../starters/README.md) and record its pinned source in the project handoff. Select only needed optional modules; replace the demo and validate the actual product. No engine mandate.

For appropriate native Kotlin/Compose products, use the [Android Starter v1.0 adoption guide](../starters/README.md#android-starter-v10--stable-ci-baseline-port-33) and [pinned baseline receipt](../starters/android-v1.0.json). Select optional audio only when needed. Record the source revision; generated tests are for disposable debug fixtures. No automatic adoption or release readiness.

For suitable engine-native games, use the [Godot Starter v1.0 adoption guide](../starters/README.md#godot-starter-v10--stable-ci-baseline-port-42) and [pinned baseline receipt](../starters/godot-v1.0.json). Choose unique identity, select audio only when needed, retain exact source revision, and validate actual product behavior. No automatic migration or export readiness.

Optional unified entry point: from trusted hub root with Node 22, `node eden-init.mjs --help`. [Launcher guide](../starters/README.md#port-43--unified-project-launcher-v10-stable-ci-baseline) and [verified receipt](../starters/launcher-v1.0.json). Record returned platform baseline and source revision. Direct initializers remain supported.

## Shared troubleshooting practice
Before material investigations, search [Lessons Learned](../LESSONS_LEARNED.md). Record transferable failures, verified fixes and workarounds in the hub during normal work; link exact evidence, distinguish hypotheses from confirmed outcomes and sanitize private details. If hub access is blocked, record pending sync in the authoritative handoff. No additional release gate or duplicate log. For games, consult [game-native navigation](../toolkit/GAME_UI_NAVIGATION_STANDARD.md), [pacing research](../toolkit/GAME_DESIGN_PACING_RESEARCH.md) and [playback resolution/consumer guidance](../audio/STARTUP_AUDIO_RESOLUTION.md) when relevant; adapt via METT-TC rather than enforce feature parity.
