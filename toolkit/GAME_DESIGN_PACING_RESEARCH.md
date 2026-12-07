# Shared game design research — pacing, challenge and enjoyment

2026-12-07. Origin: [Grid Hunt GH-V51-F research, pinned source](https://github.com/EdenP-Development/GridMates-Grid-Hunt/blob/e1f4fe097219800b552bc954e1242c1e14445bea/docs/SEARCH_FIRST_PACING_RESEARCH.md). The linked product note contains the full research synthesis, additional references, mission-duration hypotheses and playtest plan. This hub entry provides transferable guidance, not mandatory feature parity or a validated universal difficulty formula.

## Core evidence (source records rechecked 2026-12-07)
- [Linehan et al., Learning curves: analysing pace and challenge in four successful puzzle games (2014)](https://cora.ucc.ie/handle/10468/3461): observational analysis supports introducing individual skills simply, practicing and combining them, then increasing complexity. Transfer: teach, practice, combine, challenge; add recovery as a pacing hypothesis.
- [Optimal Sequencing in Single-Player Games (2023)](https://doi.org/10.1287/mnsc.2022.4665): mathematical optimization of reward/difficulty sequencing supports conditional difficulty peaks and warm-up/cool-down structures. Not proof of an exact boss schedule.
- [Leveling up fun (2025)](https://www.nature.com/articles/s41598-025-14628-2): intermediate challenge and learning progress relate to enjoyment; expectations and success also matter. Avoid universal difficulty thresholds.
- [Search and Match Task (2019)](https://games.jmir.org/2019/2/e13620/): search time varies with set size, distractor heterogeneity and age. Larger search areas are not intrinsically better; distinguish intended reasoning from accessibility friction.
- [Hidden Folks developer interview](https://www.gamedeveloper.com/design/building-thousands-of-tiny-interactions-into-i-hidden-folks-i-): environmental clues and interactions support discovery; timed challenges were dropped. Developer experience, not controlled evidence.

The additional research and community observations in the linked Grid Hunt note were not all independently rechecked during this hub transfer. Treat community opinions as qualitative leads, commercial session benchmarks as context rather than level-duration targets, and all proposed mission counts, sizes and timings as unmeasured product hypotheses.

## Portfolio application opportunities
| Product | Candidate application |
| --- | --- |
| Grid Hunt | Progressive search regions, canonical landmarks, clue variety, milestone expeditions, recovery at an advanced baseline. |
| Sudoku | Human-solving difficulty, coach instruction, meaningful mastery milestones, easy recovery puzzles; retain player-selected difficulty. |
| Word Search | Board size, word density, distractor similarity, themed book pacing, readable targets and age/device accessibility. |
| Crossroads | Academy skill progression, narrative chapters, route complexity and milestone scenarios. |
| Operation Phosphor | Training progression, varied objective pressure, escalation and recovery between demanding scenarios; timers may be appropriate to arcade modes. |
| Sector Rebound | Learn mechanics separately, then combine; calibrate bots, map complexity and match pacing without manipulating multiplayer fairness. |
| Simulation titles | Gradual system introduction, meaningful decisions, alternating pressure and recovery; no forced level structure. |

All applications are proposals for product owners to evaluate when relevant. Do not reopen accepted releases or impose Grid Hunt's board sizes, 24-mission structure or no-timer approach on unrelated games.

## Practical review checklist
- Define the player experience and intended skill, not just a level count.
- Separate complexity, duration, search space, dexterity, uncertainty and pressure.
- Teach one new skill clearly, practice in varied contexts, combine with prior skills, offer meaningful challenge and recovery.
- Make difficulty intentional; avoid poor visibility, ambiguous controls, repetition and arbitrary waiting.
- Respect player agency, optional assistance and save/resume appropriate to the game.
- Validate correctness separately from enjoyment. Observe active completion time, errors, assistance use, abandonment, perceived difficulty, enjoyment and desire to continue. Ask whether challenge came from the intended activity or interface friction.
- Use local opt-in QA and voluntary feedback, with device and experience diversity. Small samples guide iteration, not population-wide claims. No new production telemetry, monetization or data collection authorized.

Consult this reference during new game design, tutorial design, campaign expansion and difficulty calibration. Record material product-specific findings back in the hub with evidence, scope and limitations. No shared engine, release action or mandatory implementation implied.
