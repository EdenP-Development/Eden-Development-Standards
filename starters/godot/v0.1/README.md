# Eden Godot Starter v0.1 — experimental
PORT-34. Minimal original Godot 4.5.1 stable / GDScript / Compatibility renderer project. Fixed engine version is a reproducible candidate, not a claim of latest or mandatory engine version. Import project.godot in Godot, run F6/F5 as appropriate or use the CLI:
- godot --headless --path . --import
- godot --headless --path . --script tests/foundation_test.gd
- godot --headless --path . --quit-after 5

Native scene, Control containers, button signal and independent RefCounted counter. No plugins, autoloads, external runtime libraries, network, export presets, signing or creative assets. No persistence yet; counter resets on process exit. user:// identity is placeholder; replace before adoption. Use unique product identity, preserve engine-generated .uid sidecars when committing editable source, ignore .godot cache. No forced 2D/3D choice for future consumers.

Next: verify actual engine import/test/main scene, then small versioned non-sensitive persistence with independent data validation, preferences and native input/audio/lifecycle where useful. Build an independent initializer only after the foundation passes. No port of existing games, exported build or release acceptance. Headless checks do not prove physical rendering/audio or touch. CI pending.
