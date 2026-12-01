# Eden Inventory — Discovery and V0.1 Concept
Updated: 2026-12-01
Status: Concept and scope only. No executable app, repository, build, or release claimed.

## Mission
A straightforward household inventory and replenishment tracker: know what is on hand, what is running low, what to buy, and roughly what routine supplies cost. Fast to use and easy for family members to understand. Design data structures so optional small-business functionality can be added later without turning the personal app into enterprise software.

## Real initial workflow
Owner stocks household goods such as diapers, food, wipers, cleaning supplies and periodic necessities with weekly, semi-monthly, monthly, annual or custom purchasing rhythms. Today these can run out unexpectedly. Inventory should centralize quantities and shopping decisions without pretending to sense usage automatically.

## Proposed V0.1 experience
- Home: items needing attention, shopping list, quick add/search, simple category browsing. Avoid unnecessary scrolling, dense dashboards, setup or account requirements.
- Add item: name required; optional picture, category, unit (pack, bottle, each, etc.), count, stock threshold, location, estimated price, preferred purchase URL, notes, last purchased date, replenishment interval, and preferred quantity.
- Item detail: edit, plus/minus stock with clear confirmation/undo; purchase/restock action; shop link; history if recorded.
- Shopping: manually add items or suggest items below minimum and ones approaching a user-entered replenishment date; mark purchased and optionally increase quantity. Do not auto-order.
- Notifications: opt-in, locally scheduled, clear distinction between quantity-based low stock and *estimated* time-based reminders. No fake automatic consumption.
- Spending: estimate repeat purchase costs by stated interval; distinguish forecast from actual recorded purchases. Support monthly/yearly views only if straightforward and calculation is transparent.
- Data ownership: on-device local persistence, portable export and restorable backup; no mandatory cloud account.

## Illustrative item examples (not user inventory records)
- Diapers: stock by packs, minimum 2, replenishment every 2 weeks, preferred store/link, unit price.
- Windshield wipers: one spare or replacement reminder by calendar interval, not a daily decrement.
- Detergent: bottles on hand, minimum 1, estimated monthly purchase.
- Pantry food: units and optional expiration date, but no recipe/meal planner in V0.1.

## Decisions and implementation questions
- Use one simple item model with optional fields, not a lengthy mandatory form.
- Define scheduling carefully: weekly, every N days, twice monthly (specific dates), monthly, annually; intervals and calendar-based dates are not equivalent.
- Prices require currency, quantity basis and optional purchase history; forecast must avoid treating one-off items as recurring.
- Photos should be stored privately with resilient references and backup/export expectations.
- Prefer share/export at first; shared live inventory is a later feature with conflict handling and local network discovery.
- Optional QR labels and barcode lookup after core inventory works; device camera permissions should be scoped. A barcode identifies an item, but does not magically know stock.
- Multi-device business mode later needs roles, audit trail, backups, concurrent-edit conflict handling, and explicit threat model. No claim that local storage alone is secure.
- Avoid patient, medical or otherwise regulated records in initial business scenarios.

## V0.1 candidate acceptance
1. Fresh install can add, edit, search and categorize items offline.
2. Quantity and threshold changes produce correct low-stock indicators; no silent deductions.
3. Repeat dates are calculated and explained correctly, including month-end cases.
4. Shopping list supports manual entries, suggestions, and a clear restock operation.
5. Estimated costs state their assumptions and differ from logged actual spending.
6. Export/backup and restore preserve item names, quantities, price fields, dates and photos as promised; test upgrade preservation.
7. App usable without an account, with clear first-use guidance and family-friendly touch targets.

## Phasing
- **First:** Validate core flows; choose platform, storage and concise interaction design; begin in a dedicated product repository when engineering starts.
- **Then:** Implement local item/storage model, list, shopping flow, price estimates, photo optionality, backup and tests.
- **Later if warranted:** QR/barcodes, local LAN family sharing, optional small-business templates, permissions, multi-user coordination, business reports.
- **Not now:** Cloud subscription backend, remote marketplace scraping/price guarantees, financial account sync, automatic quantity detection, patient records or large ERP functionality.

## Portfolio relationship
This brief is the idea-preservation source in the central hub. Product-specific code, decisions, CI results, signing identities and handoffs belong in a future Eden Inventory repository. Apply the Ten Principles of Eden and development standards proportionately. Public release, branding and commercial claims need separate verified acceptance.
