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

## Shopping-list and adaptability expansion — 2026-12-01
Owner direction: useful for casual errands, household essentials, weekly/two-week meal preparation and later business stockrooms. Broad optional capability, not a mandatory configuration-heavy workflow. Keep inventory and shopping independently useful, with optional links between them.

### Everyday flows
1. **Quick errands:** create a list with milk, bread, eggs and immediately check items off; no stock catalog or account required.
2. **Reusable essentials:** save a template of staples, copy selectively into this week's list, adjust units/amounts, optionally schedule a reminder; do not silently fill a live list or order goods.
3. **Weekly/fortnightly meal prep:** initially create a named list and add ingredients manually. Later optional recipes, servings, 7/14-day meal plan and ingredient aggregation with explicit user review. Unknown pantry quantities remain unknown, not assumed available.
4. **Inventory replenishment:** suggest low-stock or due-soon items for a list; show why suggested, avoid duplicates, permit dismissal. Checking off purchased does not automatically update inventory until the user chooses to restock and confirms quantity.
5. **Business:** same basic list model can serve office purchasing; later roles, audit trail, approved local shared state and reporting without introducing these controls into household setup.

### Proposed initial navigation
Home (needs attention, quick shortcuts); Inventory (catalog, quantities and locations); Shopping (multiple lists and quick entry). Put optional Analytics/Reports under a secondary location/settings rather than an always-visible fourth main section. Provide first-use choice 'Make a shopping list' or 'Track items'; both paths converge naturally. No mandatory tutorial, splash delay, or scrolling-only access to primary actions.

### Suggested minimal models (design, not implementation)
- **Item:** stable ID, name, optional category/location/unit, on-hand quantity and threshold, price and purchase URL, optional image, replenishment schedule.
- **ShoppingList:** stable ID, title, optional purpose/template/recurrence and completed/archived state.
- **ShoppingEntry:** stable ID, list ID, description, requested amount/unit, checked status, optional price, optional item ID. Allow free-text entries with no Item relation.
- **PurchaseRecord:** optional confirmed amount, price, date and destination item; do not confuse check-off with purchase/stock adjustment.
- **Future Recipe/MealPlan:** separate optional domain rather than baked into inventory model. Link ingredients to catalog IDs only when explicitly matched. Consolidate repeated ingredients carefully by compatible units.

### Settings and progressive disclosure
Default simple view; optional controls reveal schedules, stock threshold, photos, purchase links, cost estimates, templates, barcode/QR, exports. Avoid global 'beginner vs pro' forks if contextual controls suffice. No surprise auto-sync or auto-deduct. Preserve manual correction, accessibility, clear errors and undo.

### Eden hub reuse decision
Reviewed templates/NEW_PROJECT_STARTER.md, DEVELOPMENT_TOOLKIT.md, starters/README.md, BRAND_IDENTITY.md on 2026-12-01. New-project starter is a briefing template, not runnable code. Web Starter v1.0 is tested/pinned but is browser-oriented, with localStorage suitable for non-sensitive single-tab data, not transactional shared business inventory. Do not copy it as a ready production Android database. Reuse documented safe persistence/backup and update/visual-QA patterns after reviewing original source and adapting for inventory. Native Android-first remains a tentative fit, not final technology approval. EPS branding remains separate from games, with existing standards and owner visual approval required.

### Research snapshot (2026-12-01)
- Grocy: https://grocy.info/ — self-hosted stock, shopping and recipes; optional feature visibility suggests progressive disclosure.
- AnyList: https://www.anylist.com/meal-planning — recipes, meal calendar, ingredient-to-list transfer; lightweight flow inspiration.
- KitchenPal: https://kitchenpalapp.com/en/ — pantry, barcode, shopping, meal planning; consider scanning as optional rather than required.
These establish comparable functionality but not an exhaustive market assessment or validated business demand. Do not copy art, proprietary UI or code.

### First prototype usability checks
- From first launch to a three-item quick list without account, network or inventory setup.
- Build a reusable essentials template; generate a current list and skip a staple without modifying template.
- Add an inventory item with just a name; optionally set stock and purchase cycle; see a clearly justified suggestion.
- Finish a shopping trip offline; confirm restock separately and verify quantity history/undo.
- Validate list persistence and upgrade/restore, especially free-text entries, photos and repeated templates.
- Test narrow/small phones, large fonts, accessible touch targets, screen reader labels and long shopping lists.

No new product repository, code, build or publication established by this update.
