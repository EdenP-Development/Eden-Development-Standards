"""Verify generated payload independently, before Godot imports it."""
import hashlib
import json
import pathlib
import sys

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def main():
    root = pathlib.Path(sys.argv[1]).resolve()
    variant, title, project_id = sys.argv[2:5]
    require(variant in ("minimal", "full"), "Unknown variant")
    full = variant == "full"
    expected = {
        ".gitignore", "assets/README.md", "project.godot",
        "scenes/main.gd", "scenes/main.tscn",
        "systems/action_edges.gd", "systems/counter.gd",
        "systems/foreground_gate.gd", "systems/local_store.gd",
        "systems/preferences.gd", "systems/viewport_fit.gd",
        "tests/foundation_test.gd", "tests/input_test.gd",
        "tests/lifecycle_test.gd", "tests/restart_test.gd",
        "tests/storage_test.gd", "README.md", "PROJECT_HANDOFF.md",
    }
    if full:
        expected.update(("systems/local_audio.gd", "tests/audio_test.gd"))
    actual = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    require(actual == expected | {"eden-project.json"}, "Unexpected generated files")
    require(not any(p.is_symlink() for p in root.rglob("*")), "Symlink in generated tree")
    manifest = json.loads((root / "eden-project.json").read_text(encoding="utf-8"))
    require(manifest["schema"] == 1 and manifest["starter"] == "eden-godot/0.1" and manifest["engine"] == "4.5.1-stable", "Incorrect schema or engine")
    require(manifest["title"] == title and manifest["id"] == project_id and manifest["userDirectory"] == "eden-project-" + project_id, "Identity mismatch")
    modules = ["storage", "preferences", "lifecycle", "input", "viewport"] + (["audio"] if full else [])
    require(manifest["modules"] == modules and manifest["assets"] == [] and manifest["expectedCases"] == (62 if full else 48), "Module or test mismatch")
    files = manifest["files"]
    require(len(files) == len(expected) and {f["path"] for f in files} == expected, "Manifest membership mismatch")
    for item in files:
        require(hashlib.sha256((root / item["path"]).read_bytes()).hexdigest() == item["sha256"], "Digest mismatch: " + item["path"])
    config = (root / "project.godot").read_text(encoding="utf-8")
    require('config/name=' + json.dumps(title, ensure_ascii=False) in config, "Project title mismatch")
    require('config/custom_user_dir_name="eden-project-' + project_id + '"' in config, "User directory mismatch")
    require('config/use_custom_user_dir=true' in config, "Custom user dir disabled")
    require('text = ' + json.dumps(title, ensure_ascii=False) in (root / "scenes/main.tscn").read_text(encoding="utf-8"), "Scene title mismatch")
    for path in expected:
        if path.endswith((".gd", ".tscn", ".godot")):
            data = (root / path).read_text(encoding="utf-8")
            require("eden-starter-demo" not in data and "res://proving/" not in data, "Hub dependency: " + path)
    print(f"GENERATED_SOURCE PASS: {variant}, {project_id}, {len(actual)} files")

if __name__ == "__main__":
    main()
