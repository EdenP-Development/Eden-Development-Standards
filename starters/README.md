# Eden project starters

## Web Starter v1.0 — stable CI baseline

PORT-29. Stable adoption label for the exact tested v0.1 implementation; no duplicate source tree, runtime rewrite, schema migration or automatic upgrade. Generated manifests intentionally retain implementation ID eden-web/0.1.

**Pinned source:** [9ac0807](https://github.com/EdenP-Development/Eden-Development-Standards/tree/9ac08079cf8dd76f67fcf2185fd81d8d6ab762ee/starters/web/v0.1). [CI evidence](https://github.com/EdenP-Development/Eden-Development-Standards/actions/runs/46588483718): 40 Node tests and 12 Chromium tests passed. [Baseline receipt](web-v1.0.json) records Git blob identities for every starter file and workflow at the tested revision. Current main matched that scoped tree at promotion.

## Start a project
1. Complete the new-project brief; choose web only if appropriate.
2. Clone the hub or obtain the pinned source. In the pinned starter directory with Node 22 run:
   ```sh
   node init.mjs "My Game" my-game ../my-game viewport input
   ```
   Destination must not exist. Select optional save-transfer, viewport, input, audio as needed.
3. In the generated directory run `node --test tests/*.test.mjs` and `python -m http.server 8000 --bind 127.0.0.1`; open http://localhost:8000. Replace the demonstration with the product's design.
4. Record the pinned source commit and baseline label in the product handoff. Retain initial fingerprints, establish actual product tests, review rights and choose assets separately from the creative catalog.

Core storage/settings/lifecycle; optional portable-save codec, viewport, input and audio. The proving ground stays in the hub. No accounts, runtime dependencies, automatic asset import, repo creation, signing or publication.

## Acceptance and limits
Node tests include independent generated-project subprocess runs (minimal 7, full 36). Chromium tests cover the original shell (5), integrated proving ground (4), and independent generated shells (3). Optional modules are not activated automatically in generated shells. Actual browser media playback uses a synthetic tone; no listening-quality or physical device claim. Same-origin namespaces prevent accidental collisions, not malicious access. Local storage is for non-sensitive single-tab data; no transaction, authenticated backup or universal migration guarantees. Consumer-specific validation, interruption handling, accessibility, rights and release checks remain required. Windows local execution and physical devices remain untested.

## Maintenance
Keep this receipt immutable; later releases reference new exact tested commits. Fix reproducible defects and add capabilities when a named consumer requires them. No forced adoption across existing products. Loading/restoring state must not itself award progression (PORT-27A regression). No new product created here.

## Android Starter v1.0 — stable CI baseline (PORT-33)

Stable adoption label for the exact tested v0.1 implementation; generated manifests intentionally retain eden-android/0.1. No source duplication, automatic upgrade or forced adoption.

[Pinned source](https://github.com/EdenP-Development/Eden-Development-Standards/tree/7325ef229eb002d0e883fd01aead3a758c24109b/starters/android/v0.1) · [CI evidence](https://github.com/EdenP-Development/Eden-Development-Standards/actions/runs/46773905764) · [Baseline receipt](android-v1.0.json). All 35 scoped source/workflow blobs matched current main at promotion. 108 verification cases passed across original foundation, initializer and two independent generated applications (including three cold restarts); counts include repeated suites in independent configurations, not 108 unique test methods.

### Start a native project
Use Node 22 in the pinned Android starter directory:
```sh
node init.mjs "My App" org.example.myapp ../my-app
node init.mjs "My Game" org.example.mygame ../my-game audio
```
Examples only; select a unique product-owned package and a nonexistent destination. Generated source is independent; no hub runtime dependency. Use installed Gradle 8.11.1, JDK 17, SDK 36 and build-tools 35.0.0; follow generated README and handoff. Record pinned source and baseline label. Choose product design, assets and signing separately. Tests reset disposable debug records; never run against valued data.

### Scope and limits
Core local persistence, preferences, foreground leases, responsive form/menu content; optional local audio controller and adapter. Separate progress/preferences, strict bounded records, actual force-stop persistence, verified native media with a test-only synthetic tone. Generated APK identity/label and fixture isolation checked. Audio not automatically wired; consumer owns focus, resource lifecycle and persistence. No bundled wrapper, generated CI workflow, credentials, imported creative assets or publication. Single-owner non-sensitive records; no encryption, migration, power-loss or signed-upgrade guarantee. Linux CI and API 36 emulator only; Windows, physical devices, tablet/TalkBack and product release acceptance separate. Stable does not mean store-ready or certified secure.

Maintain pinned receipt unchanged; new revisions require new evidence. Fix concrete defects and adopt modules according to product need.

## Godot Starter v1.0 — stable CI baseline (PORT-42)

Stable adoption label for exact tested eden-godot/0.1 source; no duplicate tree or automatic upgrade. [Pinned source](https://github.com/EdenP-Development/Eden-Development-Standards/tree/64279d09ccafb04e4d85921bbc0c810c69839bb1/starters/godot/v0.1) · [CI evidence](https://github.com/EdenP-Development/Eden-Development-Standards/actions/runs/47203218935) · [Baseline receipt](godot-v1.0.json). All 27 scoped source/workflow blobs matched main at promotion. All 187 configured cases passed (77 hub, 48 minimal, 62 audio-enabled); repeated suites count separately by configuration. Source integrity and actual engine identity checks additional. Three independent-process restart gates passed.

### Start an engine-native project
Use Node 22 in the pinned starter directory:
```sh
node init.mjs "My Game" my-game ../my-game
node init.mjs "My Audio Game" my-audio-game ../my-audio-game audio
```
Choose a unique project ID and nonexistent destination. Open generated project.godot with pinned Godot 4.5.1 stable (GDScript, Compatibility renderer), F5 to run. Record baseline/source revision in product handoff. Replace demonstration with distinct gameplay, presentation and assets. Follow generated README and pinned CI test procedure using fresh disposable user-data directory and explicit opt-in. No hub runtime dependency.

### Scope and limits
Core counter reference, bounded versioned local records, separate reduced-motion preferences, foreground leases, native action edges and optional-use viewport geometry; selectable native audio module. Generated minimal/full source trees have 19/21 files, respectively. Hub-only proving ground, generator and acceptance probes not copied. Audio not automatically connected; caller owns lifecycle, streams and preferences. No forced engine choice, exports, signing, external dependencies, creative import, repository creation or publication. Headless Linux acceptance does not establish graphical, Windows, physical input/audio, OS interruption or export readiness. Small non-sensitive single-owner records only; no concurrent writer, migration, encryption or power-loss guarantee. Product-specific gameplay, accessibility, rights and release acceptance remain separate. Maintain pinned receipt; new versions require fresh evidence.

## PORT-43 — Unified project launcher (v1.0 stable CI baseline)

From the hub root with Node 22:
```sh
node eden-init.mjs --help
node eden-init.mjs web "My Game" my-game ../my-game viewport input
node eden-init.mjs android "My App" org.example.myapp ../my-app audio
node eden-init.mjs godot "My Game" my-game ../my-game audio
```
Use a unique ID/package and a nonexistent destination with an existing parent. Paths are relative to the invoking shell. The launcher verifies each selected stable receipt's scoped Git blob identities before importing the existing initializer and returns its release, source commit and generation result. It does not authenticate the receipt independently; use a trusted hub checkout. A changed scoped file blocks generation instead of silently claiming the stable baseline. No network, installer, shared runtime, generated metadata edits, repo creation or publishing. Record the returned source commit in the product handoff. Platform-specific validation remains authoritative. All eight launcher checks passed in CI run 47206630310; [pinned launcher receipt](launcher-v1.0.json). Existing three stable baselines unchanged. See [foundation closeout](../FOUNDATION_CLOSEOUT.md).
