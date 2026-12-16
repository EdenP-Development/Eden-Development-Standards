# EdenP Session Initialization Protocol (ESIP)
Owner-directed, 2026-12-07. Applies to every product and hub development session. Proportionate to risk; not a new recurring audit or reporting bureaucracy.

1. Establish project identity, commander's intent, existing owner decisions and active objective.
2. Resolve the hub's current main SHA and inspect changes since the last reviewed hub SHA in the project handoff (compare commits; if missing, inspect recent commits and applicable documents). Read README, relevant policies, lessons learned, portfolio priorities, registry and toolkit as appropriate. Record relevant changes and why they matter; do not claim full review from a file listing.
3. Read current product handoff, actual active branch/head, PRs, CI and release evidence. Preserve concurrent work. Distinguish current facts from historical notes and conversation memory.
4. Reconcile project-specific procedures with hub standards and owner decisions. Existing working infrastructure, identities and credentials take precedence over redundant setup. Do not weaken genuine security/privacy/release gates; resolve conflicts explicitly. Consult proven cross-project procedures before inventing new ones.
5. Conduct METT-TC and execute the next bounded task. On encountering a material blocker, regression or tool limitation, invoke the standing hub-first troubleshooting rule below before escalating or repeating an investigation. Regular ChatGPT + GitHub first, Work when appropriate, owner-local tools when necessary; Codex only as last resort with explicit approval.
6. Verify outcomes and sync GitHub. Record last reviewed hub SHA, applicable changes, exact product evidence, blockers and next step in existing handoff or linked receipt. Never record secrets. Avoid unnecessary commits that restart active CI or invalidate frozen release source; use linked issue/PR evidence instead.
7. Repeat hub synchronization before major milestones, after context loss, and periodically during extended sessions. Feed reusable lessons back into the hub at normal handoff points.

If hub access fails, state the gap, use last verified evidence for safe bounded work, and do not guess or perform irreversible conflicting changes. No automatic propagation into other chats is claimed.

## Project instruction bootstrap
Before development in a new chat or after context loss, read https://github.com/EdenP-Development/Eden-Development-Standards/blob/main/SESSION_INITIALIZATION.md and execute ESIP against the latest hub and project state. Repeat before major milestones. Reuse existing infrastructure and respect owner decisions; avoid redundant setup. GitHub evidence supplements conversation continuity. Keep handoff synchronized.

## AUDIO-05 — Owner-confirmed original startup audio fix (2026-12-08)
Full game Media3-first QA owner reports original issue fixed; screenshot confirms active Media3 and music playing. Scope is owner-observed original symptom, not full physical acceptance or proven root cause. See https://github.com/EdenP-Development/Eden-Development-Standards/blob/main/audio/STARTUP_AUDIO_RESOLUTION.md for evidence and adoption matrix. Next production integration audit, license/dependency and signed upgrade/save continuity checks; no storefront changes.

## Standing rule — Hub-first troubleshooting
Owner-directed 2026-12-14. Applies across all Eden products and development environments. Whenever a material error, tool limitation, regression or blocker arises, consult LESSONS_LEARNED.md, DEVELOPMENT_TOOLKIT.md, applicable standards and linked successful product receipts before repeating investigations, inventing infrastructure, requesting owner intervention or escalating tools. Match the actual failure to prior evidence; inspect source and constraints before adapting a fix. Verify the outcome independently. If no compatible documented remedy exists, perform proportionate troubleshooting and record reusable findings at the normal handoff checkpoint. A connector limitation is not proof that every established route is unavailable. Follow the existing execution priority and preserve security, permissions, signing, save and release safeguards. No duplicate reporting or automatic propagation is implied.

## ECO — consolidation coordination (2026-12-15)
At normal initialization and major checkpoints consult [PORTFOLIO_CONSOLIDATION.md](PORTFOLIO_CONSOLIDATION.md) for applicable assignments. Dedicated product chats own implementation; acknowledge relevant assignments in existing handoff or linked issue at safe checkpoints. Do not interrupt active work or invalidate frozen candidates for administrative updates. Escalate material security issues promptly. Respect access/usage pauses and preserve owner approval gates. No automatic cross-chat notification.

For branch integration, PR reconciliation or workflow retirement, consult [ECO-04D lifecycle guidance](BRANCH_WORKFLOW_LIFECYCLE.md). Adopt at existing verified checkpoints; preserve product ownership and active work.
