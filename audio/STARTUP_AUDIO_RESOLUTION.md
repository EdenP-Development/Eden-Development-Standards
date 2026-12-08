# AUDIO-05 — Sudoku startup audio resolution and portfolio adoption (2026-12-08)

## Accepted evidence
Owner reports "Yup that fixed the issue" on the actual full-game Media3-first QA, screenshot confirms Startup QA engine Media3 and Evening Puzzle playing at 50%. Candidate source 4290c969f1401c7bcbc2bbba04703e47c15a6dc1, run 48115686994, artifact 16193746289. Four dual-engine instrumentation cases passed; default regression run 48115636910 passed 21 startup cases and release dependency isolation. Earlier standalone comparison showed legacy stationary clock interval 253ms, two Media3 attempts advancing without reported underruns, owner heard no interruption. Physical full-game owner acceptance of original symptom is positive; no fresh trace, repeat count, full physical matrix or exact causal diagnosis supplied. Do not claim all devices fixed or production shipped.

## Reusable lesson
Prepare/validate essential state before interface handoff. Separate media preparation from actual output activation; preparation is not acoustic continuity. Use one activity-level music owner, respect lifecycle, focus, volume and mute, independent short SFX, optional audio failure never blocks gameplay. Preserve original assets. Measure actual cold startup with same soundtrack/route, compare engines, distinguish reported clock from audible result. Media3 1.8.0 is the verified experimental Android soundtrack candidate, not a mandated universal dependency. Avoid speculative delays and destructive data changes.

## Adoption matrix
- Sudoku: owner accepted original symptom in isolated QA; next production integration audit, dependency/license review, complete lifecycle/settings/device checks, signed upgrade and save continuity before public release.
- Word Search: inspect actual Android audio and startup implementation; evaluate same contract and Media3 compatibility, preserve save identity.
- Grid Hunt / Crossroads: inspect engine and shared soundtrack architecture; test cold launch, transitions, SFX and lifecycle; adopt platform-appropriate adapter.
- Operation Phosphor / Sector Rebound / The Last Taters: inspect browser/WebView implementation; apply shared readiness and audio ownership contract, gesture unlock and Web Audio lifecycle; do not blindly import Media3 into JavaScript.
- The Town Was Fine: repository not registered; apply contract when project accessible.
Each project must record current engine, evidence, gaps, scoped implementation and regression/physical acceptance in its own handoff and link this receipt. No automatic cross-project runtime migration or storefront change. Audit before changing; use existing assets and standards.

## References
[COLD_PLAYBACK_RESEARCH](COLD_PLAYBACK_RESEARCH.md), [PLAYBACK_ENGINEERING](PLAYBACK_ENGINEERING.md), [startup readiness](../branding/game-startup/READINESS.md), [Sudoku issue #129](https://github.com/EdenP-Development/SudokuTogether/issues/129).

## Adoption ownership (2026-12-08)
Owner directs each dedicated game development chat to handle its own audit and implementation when applicable. This hub is the reference; Sudoku session handles Sudoku only. No blanket migration or cross-project runtime change.
