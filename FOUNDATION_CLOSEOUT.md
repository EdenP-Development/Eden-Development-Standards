# PORT-44 — Development foundation closeout

Status: stable CI baselines established; event-driven maintenance.

## Commander's intent
Standardize the groundwork, not the experience. Use verified local-first platform foundations to reduce repeated engineering, preserve product identity, and focus on playable/useful product milestones. METT-TC governs adoption; no compulsory refactoring or universal runtime.

## Evidence
| Foundation | Pinned source | CI run | Cases |
| --- | --- | --- | ---: |
| Web v1.0 | 9ac08079cf8dd76f67fcf2185fd81d8d6ab762ee | 46588483718 | 52 |
| Android v1.0 | 7325ef229eb002d0e883fd01aead3a758c24109b | 46773905764 | 108 |
| Godot v1.0 | 64279d09ccafb04e4d85921bbc0c810c69839bb1 | 47203218935 | 187 |
| Launcher v1.0 | dc21f20516445f4585a2e1e0e859781ac638e0cb | 47206630310 | 8 |

355 passed cases across distinct recorded runs, including repeated suites in independent configurations; not a single combined fresh run or 355 unique test methods. Launcher eight tests passed on Linux Node 22; all 87 platform scoped files and six launcher/receipt files matched pinned identities at promotion. See [catalog](starters/README.md) and [launcher receipt](starters/launcher-v1.0.json).

## Operating procedure
1. Define product brief and choose platform based on actual need.
2. Use root launcher or direct pinned initializer; unique ID, existing parent, nonexistent destination. Record returned source and baseline in handoff. Select optional modules deliberately.
3. Replace demo with distinct experience; consult creative catalog only for needed approved assets.
4. Test actual product on intended platforms; preserve data, signed candidates and evidence at normal freeze milestones.
5. Record concrete gaps in product handoff. Fix shared components only when a reproducible defect, material security/compatibility need, or confirmed consumer requirement warrants it. New baseline revisions require fresh evidence; preserve old receipts.

## Remaining obligations
Windows-local launcher/toolchain rehearsal, physical devices, Godot graphical/audio/export acceptance, and product-specific release checks remain separate. Existing archive recovery and owner-local signing custody obligations remain open as applicable; this closeout does not re-audit them, declare products release-ready, change release order, authorize publishing, or migrate existing games. Product chats retain authority over their own active milestones. No new recurring audit or additional platform starter planned without concrete need. Next central work is event-driven, not another speculative development phase.
