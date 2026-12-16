# Branch, PR and workflow lifecycle — ECO-04D
2026-12-16. Incremental portfolio guidance implementing the owner-authorized ECO coordination directive. Existing ESIP, signing, save, release and recovery safeguards prevail. Dedicated product chats own adoption at a suitable checkpoint; HQ does not integrate application branches.

## Authoritative source
Maintain one clearly identified engineering baseline per product, normally main, with exact active branch/PR and verified source in the existing handoff. An engineering baseline is not a public release authorization. Where main serves an existing website or legacy product, document separate platform/deployment authority rather than forcing a single branch. Preserve immutable release source references and exact artifacts; don't rebuild accepted releases for administrative changes. Existing active branches remain valid until reviewed integration.

## Branch and PR lifecycle
- Start bounded work from the actual current baseline; identify intent, base, dependencies and acceptance checks. Reuse a current branch for a coherent iteration when appropriate, not one branch per trivial fix.
- At a meaningful verified checkpoint, reconcile against fresh remote main and active work. Compare ancestry AND content; squash/cherry-pick and divergent histories require content-level evidence. Preserve unique assets, tests, receipts and owner decisions.
- Prefer small reviewed integration PRs. Large historical stacks may need one reviewed cumulative baseline instead of replaying every old PR. Verify exact integration head and relevant tests; review workflow triggers, signing boundaries and save compatibility before promotion. No force pushes, unrelated merges, blind rebases or automatic default-branch switches.
- Before closing a superseded PR, record replacement PR/commit and evidence that unique useful changes and historical receipts are preserved. Unresolved experiments remain open or explicitly deferred. Branch deletion is a separate decision; preserve branches needed by dependent PRs, frozen candidates or evidence links. No mass deletion/closure by age.
- Keep handoff current at normal checkpoints: authoritative branch, exact head, active PR, accepted baseline, outstanding blockers and next action. No parallel reporting system.

## Workflow lifecycle
Prefer stable reusable build/test entry points and parameterized scripts for repeated work. A project may retain specialized native, security, save, asset, accessibility or release checks where they provide distinct coverage. No arbitrary workflow count target.
Classify each workflow as current/protected, active experiment, historical retirement candidate, or unknown. Before retirement check enabled state, recent runs and all relevant branches, triggers (including path filters, manual dispatch, schedules and workflow_run), reusable callers, required checks/rulesets, external integrations, scripts, artifact consumers, and release/handoff references. Missing or inaccessible evidence means unknown, not obsolete. A historical filename can still be active.
For consolidation, map old checks to replacement checks, retain security and failure semantics, test positive and negative cases, verify artifacts and exact source, then change required checks only with appropriate review and authorized access. Retire in a bounded reviewed PR, retain historical Git and release receipts. Avoid unnecessary CI triggers on frozen source; never weaken checks merely to save minutes.
Keep signing workflows product/channel-specific with explicit secret mapping, least privilege, trusted reviewed source and pinned certificate checks. No blanket secrets: inherit for shared untrusted build jobs. Never grant PR code access to signing credentials. Do not assume branch conditions alone are an access boundary. Review permissions and environment protection separately.
Use existing artifact storage controls and recovery policy; avoid duplicate uploads where safe, but preserve accepted bytes before expiry. No automatic release publication, signer changes, or customer data changes.

## Adoption lanes
- Sector Rebound: maintenance first; reconcile stacked historical PRs and classify 119 main workflows without altering published Beta 1.
- Sudoku: protect current V1 branch and active older-named checks; consolidate after a suitable verified milestone.
- Crossroads and Word Search: establish reviewed engineering baseline from active stacks; preserve frozen builds, unique art, save and signing safeguards. Crossroads NO SIGN/NO SHIP remains.
- Grid Hunt: reconcile main-only commits and historical PR #12 before integration.
- Satchel: explicitly resolve web/Android divergence and preserve Pages deployment; no default branch switch by assumption.
- Inventory: use lean existing CI as a reference, not a mandatory architecture. Comms and Ready retain specialist checks; reconcile old handoff/PR state.
- Private/inaccessible projects: defer until authorized access returns; do not reconstruct from stale snapshots.

## Minimum adoption receipt
In existing project handoff or linked PR/issue record: reviewed hub SHA; exact baseline/active head; relevant ECO assignment; disposition with evidence; replacement coverage if any; unresolved dependencies and next action. No routine new tracker or approval ceremony. HQ records material progress in PORTFOLIO_CONSOLIDATION.md. Product acceptance and owner authorization gates remain independent.
