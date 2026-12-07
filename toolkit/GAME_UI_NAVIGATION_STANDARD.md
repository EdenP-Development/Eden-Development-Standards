# Game-native UI and navigation standard
Owner direction — 2026-12-07. Applies to Eden games where appropriate, including GridMates and standalone titles; adapt through METT-TC. This is a design and acceptance standard, not a mandate to redesign accepted releases or copy a single UI between games.

## Commander's intent
Games should look, feel and behave like games, including menus. Avoid webpage-like continuous vertical scrolling as the default solution to fitting content. Choose interactions based on player purpose, gameplay identity, available space and accessibility, not implementation convenience or novelty.

## Design requirements
- Prefer a coherent, bounded decision per screen, with clear primary and secondary actions and thematic visual hierarchy.
- Use direct buttons for frequent actions; consider paged panels, illustrated carousels, wheel/radial selectors, chapter routes, shelves, tabs or contextual overlays when they improve the experience. Word Search shelf browsing is an inspiration, not a required component.
- Scrolling remains appropriate for long lists, journals, settings, advanced configuration and accessibility fallback where it feels natural. Do not ban scrolling or clip content to achieve a fixed screen.
- Essential controls must remain discoverable. Provide explicit arrows/buttons as alternatives to gesture-only browsing, with position indicators where useful. Avoid hidden mandatory interactions and unnecessary animation delays.
- Back returns to the logical parent, Home is a distinct destination, Close dismisses the overlay, Resume restores the activity. System Back mirrors the appropriate in-game action. Do not depend on system navigation. Preserve progress and confirm genuinely destructive actions.
- Keep visual language cohesive, including menus, gameplay, feedback and transitions. Reuse semantic roles rather than force identical art or layouts. Respect reduced-motion/audio preferences and input accessibility.
- Adapt to portrait/landscape, tablet, browser and PC where supported. Preserve gameplay viewport, comfortable touch targets, keyboard/controller access where applicable and larger text. Separate map/camera movement from menu scrolling.

## Candidate application (not mandates)
| Product | Possible fit |
| --- | --- |
| GridMates Word Search | Shelf/book pagination, direct page selection |
| GridMates Sudoku | Compact Home, mode and puzzle-size selection, paged collections |
| GridMates Grid Hunt | Illustrated Atlas carousel, chapter route, field journal, dedicated map viewport |
| GridMates Crossroads | Adventure route, board-first controls, compact contextual panels |
| Sector Rebound | Compact mode tiles or selector, readable lobby and match HUD |
| Operation Phosphor | Mission selector, requisition panels, dedicated tactical viewport |
| The Last Taters | Contextual colony panels, paged journal or story chapters, appropriate scroll for long records |

## Acceptance and adoption
At relevant UI milestones, record screen purpose, alternatives considered and why the chosen interaction fits. Compare actual before/after screenshots and navigation paths; test visible exits, system Back equivalence, overlay dismissal, resume, save safety, discoverability, taps to common actions, viewport, orientation, large text and supported input methods. Include physical owner review when practical. No arbitrary zero-scroll target or mandatory feature parity. Do not reopen stable releases solely for conformity; adopt during relevant work and prioritize demonstrated player friction. No universal shared UI framework required. Product-specific decisions and evidence remain in each repository.

Related: [game design pacing research](GAME_DESIGN_PACING_RESEARCH.md), [toolkit index](../DEVELOPMENT_TOOLKIT.md).