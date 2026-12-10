# GridMates companion artwork — discovery reference

PORT-48C.3 | 2026-12-10. This index points to original source and does not duplicate binaries or grant rights. Use the exact consumer-specific approved revision.

## Woodland portraits

Canonical [packaged-assets manifest](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/design/woodland/packaged-assets.json) lists 12 originals and derivatives: owl, fox, rabbit, bear, badger, hedgehog, robin, deer, squirrel, otter, tortoise, cat. [Generation provenance](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/design/woodland/generation.json) records art direction and original identifiers. Source tree inspection found all 12 original and derivative paths and all 12 runtime sizes matched. [Word Search reference](https://github.com/EdenP-Development/GridMates-Word-Search/blob/cb5e041f4cd523a9e491b8e9e0beeedf6cb81edc/design/woodland/approved-portrait-reference.json) matches all 12 original and derivative SHA256 pairs; its historical status text is not a fresh consumer packaging receipt. It specifies pinned build-time import, no committed duplicate PNGs. Later [Build127 evidence](https://github.com/EdenP-Development/GridMates-Word-Search/blob/cb5e041f4cd523a9e491b8e9e0beeedf6cb81edc/docs/devlog/2026-12-05_WORD_SEARCH_WOODLAND_CATALOG_AND_OWNER_PLAYTEST.md) describes illustrated catalog, not independent verification of all 12 portraits in exact APK. No fresh binary rehash or master archive recovery here. Other current portrait files are outside this particular 12-item manifest; do not infer total collection size.

## Five companion expression packs

[Contract and historical acceptance](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/docs/BETA4_COMPANION_EXPRESSIONS.md): Fox, Owl, Octopus, Honeybee, Cow, 12 stable expressions each, 512px RGBA PNG masters and 192px RGBA WebP runtime, transparent margins. Historical runs 46538266988, 46538266949, 46538266897 reported pass and 18 captures inspected. Physical/mixed-version acceptance separate.

| Pack | Source archive layout | Preparation script |
| --- | --- | --- |
| Fox v1 | 13 split parts under design/emotes/fox/v1/transfer | [prepare](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/scripts/prepare_fox_emotes.py) |
| Owl v1 | 1577599-byte ZIP under design/emotes/owl/v1 | [prepare](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/scripts/prepare_owl_emotes.py) |
| Octopus v1 | 1926089-byte ZIP under design/emotes/octopus/v1 | [prepare](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/scripts/prepare_octopus_emotes.py) |
| Honeybee v1 | 2837396-byte ZIP under design/emotes/honeybee/v1 | [prepare](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/scripts/prepare_honeybee_emotes.py) |
| Cow v1 | 15 split parts under design/emotes/cow/v1/transfer | [prepare](https://github.com/EdenP-Development/SudokuTogether/blob/c66c2d70eaaeae9a0ca37682963bf83a324dca97/scripts/prepare_cow_emotes.py) |

Source tree presence only; no new extraction or independent archive byte checks. Honeybee script verifies full ZIP hash, exact member inventory, CRC, each master/runtime hash, dimensions, RGBA and transparent margins. Other scripts linked for inspection before reuse. Keep stable IDs and fallback semantics where compatible; do not require multiplayer or cosmetic economy merely to use artwork. Existing Fox fallback does not guarantee historical sender appearance fidelity. Independent master custody, exact consumer rendering and rights remain separate.

## Product-specific artwork

[Operation Phosphor icon](../branding/operation-phosphor/v1.0/README.md) is already preserved for portfolio use; not a generic game icon. Source and destination Git identities matched per existing receipt, SHA256 source-recorded. Do not duplicate assets or expose additional private implementation references. Storefront-specific artwork remains with approved product records; use actual gameplay captures when representing gameplay.
