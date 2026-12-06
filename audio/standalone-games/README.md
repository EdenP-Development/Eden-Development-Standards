# Standalone game audio — context-aware pilot v0.1 (proposed)

Owner direction 2026-11-30: Sector Rebound is the first standalone Spudacus title designated to pilot its own soundtrack with playback driven by game context, distinct from GridMates' shared puzzle library and user-directed Music Corner. This is a development reference, not an approved portfolio-wide standard or claim of implemented playback.

## Reuse boundaries
Reuse engineering, not soundtrack identity: stable asset IDs, manifest validation, rights/custody, one playback owner, independent music/SFX controls, lifecycle and focus handling, graceful silence, offline bundle, build parity and acceptance receipts. Preserve each game's creative identity, engine and context map. GridMates retains its existing standard and library. Other standalone games may adopt the eventual proven controller contracts or reference implementations after product-specific review; no automatic rollout.

## Pilot state contract (proposed)
| Context | Behavior |
| --- | --- |
| Startup branding | Silent; no music before foreground readiness and startup completion/skip |
| Home, Help, Dossier | Menu playlist; same context navigation does not restart music |
| Hangar, mission setup, LAN lobby | Preparation playlist; context change initiates bounded transition |
| Active match, including LAN and spectator | Combat playlist; local audio independent of network synchronization |
| In-game pause | Duck or pause according to reviewed policy; resume same track without duplicate start |
| Match result | Existing short result cue; transition to menu/preparation according to actual navigation |
| Background, focus loss, recovery lock, disposal | Stop/release as appropriate; no background service or stale callbacks |
| Missing/unapproved asset, mute, error | Graceful silence; gameplay never blocked; retry policy bounded and truthful |

Distinguish in-game pause from Android lifecycle pause. Prefer simple transitions first; crossfade is optional and must be justified by device performance. Playlist selection avoids immediate repeats; no per-frame restart. Define priority and transition table, test rapid navigation and interruption races. Keep engine-agnostic manifest/state contracts; WebView/Android implementation is pilot-specific, not a mandated backend. No runtime network or accounts.

## Production and verification
FIELDGRID Vol I: two menu, one preparation, three combat tracks proposed. Track-specific creation-time Suno plan/terms, generation metadata, input/edit rights, original master, derivative recipe, measured loudness, stable IDs and exact hashes; private authorized storage and independent recovery per BUS-02 and PORT-22D. No unapproved tracks in distributed artifacts, no private receipts or prompts in public hub. Independent music and SFX preferences preserve existing off and zero settings; no silent expansion of portable backup. Preserve existing procedural effects; assess mix and masking.

Record design choices, rejected alternatives, exact source/CI and asset versions, failures, measured performance and device observations. Test context transitions, duplicate/stale requests, pause/resume, focus, background/foreground, mute/volume persistence, missing assets, offline, rapid rematch, LAN independence, packaged hashes, memory/CPU and audible transitions on physical hardware. Compare baseline and candidate, distinguish measured results from targets. Signed update preservation and owner acceptance remain separate release gates.

## Promotion criteria
Pilot stages: proposed -> implemented -> automated verification -> physical acceptance -> owner-approved reference. Only promote reusable contracts after evidence, including failure modes and limitations; link exact implementation and tests rather than requiring other titles to copy source. No production music generated, integrated, approved or distributed at this checkpoint.

## Reference
Sector Rebound [roadmap](https://github.com/EdenP-Development/Ricochet-Rumble/blob/polish/sr-b1-p00-playtest-2026-11-30/docs/BETA1_PLAYTEST_REFINEMENT_2026-11-30.md), draft PR #190. Related [GridMates audio](../gridmates/README.md), [asset licensing](../../ASSET_LICENSING.md), [release checklist](../../RELEASE_CHECKLIST.md).

## Pilot implementation checkpoint — 2026-11-30
Sector Rebound draft #191: [pure music policy and synthetic tests](https://github.com/EdenP-Development/Ricochet-Rumble/tree/793c545b09ef61849b427f28894f6f065ad40ced), exact-head [CI PASS](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46570746155). Bounded failed-track fallback and basic manifest filtering verified at e409279 ([CI PASS](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46571354432)). Single-owner browser adapter prototype 04ecd0f, fake media race fixtures c0540fc, CI inclusion 7e37b60; [adapter CI](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46571410946) pending at observation. Background release, same-context continuity, no immediate repeat with multiple eligible tracks, stale event rejection and graceful silence are pilot design choices; real browser/Android behavior, local asset-only validation, persisted preferences, native packaging, lifecycle/focus wiring and device performance still require evidence. No approved soundtrack assets or live game integration. Reference status remains proposed; no rollout to other titles.

## Browser and game integration checkpoint — 2026-11-30
A02 [exact-head adapter CI PASS](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46571410946); A03 [real Chromium silent PCM and manifest CI PASS](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46572299819) at bd8bce3. The manifest gate restricts known IDs, groups, approved local relative paths and digest format; actual file digest verification remains outstanding. A04 [candidate 4182319](https://github.com/EdenP-Development/Ricochet-Rumble/commit/4182319c5416acb3cf792ad5759a3ad87f633b78) adds atomic context/preference snapshots, a deterministic classic-script bundle for file-origin Android WebView and dormant game hooks. Exact blob parity for web/Android index, game and runtime verified through GitHub. Empty manifest retains procedural music; Android recorded playback deliberately disabled until focus/startup/lifecycle integration and QA. No real music, new save fields, native security changes, promotion or release. Verify A04 CI and a live-game fixture using injected synthetic tracks before enabling. Shared reference still proposed.

## Live game and native readiness checkpoint — 2026-11-30
A04 actual game navigation with temporary silent PCM passed at 47990bd ([CI 46574795200](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46574795200)); verifies Dossier/Home continuity, Hangar and combat transitions, pause/resume, persisted mute and no external requests. A05 candidate 98d2db89b56299519b10e5a2943f38e26769320c implements synchronized native startup/resumed/focus/disposal readiness, overlay completion callback, read-only JS bridge getter and lifecycle suspend notification; JVM truth-table regression added, exact-head CI and Android compilation not yet confirmed. Native recorded playback remains disabled; next consume readiness in JS with synthetic native fixture and verify APK packaging/device behavior. No real assets, permission relaxation or portfolio promotion.

## Native packaging and independent volume checkpoint — 2026-12-01
Exact head 60cd505 native bridge/browser regression [46587779495](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46587779495) and isolated Android package [46587779578](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/46587779578) PASS. Independent music volume candidate ae7079c uses optional numeric field in existing preferences, defaults to 100% to preserve legacy procedural levels, scales recorded and procedural music independently of SFX. Package 46589258416 PASS; regression 46589258446 stopped at obsolete literal gating assertion; 9ba8b68 retains full gating and adds six exact backup roundtrip cases, rerun pending. Existing 15 procedural SFX cues retained; sound-design/mix acceptance after soundtrack integration. Actual Android audio playback and asset digest verification pending; no real soundtrack assets or promotion.

## PORT-48 — Consumer evidence refresh (2026-12-06)

Sector Rebound isolated audio correction candidate 340b9927a904b03665eaab8591f4a0a6bab9ae30 passed [consolidated Android QA](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/47598288325) and [movement QA](https://github.com/EdenP-Development/Ricochet-Rumble/actions/runs/47598288323). Do not infer audible physical acceptance or production promotion. Standalone soundtrack/packaging references remain consumer-specific; private inventories, exact asset entitlement, actual device mix and integration evidence belong in authorized product contexts. No new shared audio library or release approval. Prior proposed statements above are historical checkpoints.

## Shared playback engineering research — 2026-12-06

See [shared playback engineering](../PLAYBACK_ENGINEERING.md) for professional platform references, proposed session-position retention, diagnostic failure catalog and consumer adoption plan. This supplements current policy; no runtime change or shared-standard approval yet.
