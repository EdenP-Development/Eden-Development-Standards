"""CI acceptance of generated projects; no destructive device operations here."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import zipfile

root = Path(os.environ["GENERATED_DIR"]).resolve()
workspace = Path(os.environ["GITHUB_WORKSPACE"]).resolve()
variant = os.environ["GENERATED_VARIANT"]
package = os.environ["GENERATED_PACKAGE"]
audio = variant == "full"
def require(condition, message):
    if not condition:
        raise SystemExit(message)

require(variant in {"minimal", "full"}, "Unknown fixture")
require(root != workspace and workspace not in root.parents, "Generated source must be outside hub")
manifest = json.loads((root / "eden-project.json").read_text())
require(manifest["starter"] == "eden-android/0.4", "Starter identity mismatch")
require(manifest["applicationId"] == package, "Identity mismatch")
require(manifest["debugApplicationId"] == package + ".debug", "Debug identity mismatch")
require(manifest["title"] == os.environ["GENERATED_TITLE"], "Title mismatch")
require(("audio" in manifest["modules"]) == audio, "Module mismatch")
require(manifest["expected"] == {"core": int(os.environ["EXPECTED_CORE"]),
    "instrumentation": int(os.environ["EXPECTED_NATIVE"]), "coldRestart": 1}, "Test counts mismatch")
if len(sys.argv) == 1:
    paths = set()
    for entry in manifest["files"]:
        rel = entry["path"]
        path = (root / rel).resolve()
        require(root in path.parents and path.is_file(), "Invalid payload path")
        require(rel not in paths, "Duplicate manifest path")
        paths.add(rel)
        require(hashlib.sha256(path.read_bytes()).hexdigest() == entry["sha256"], "Fingerprint mismatch: " + rel)
        if path.suffix in {".kt", ".kts", ".py"}:
            require("org.edenstarter." not in path.read_text(), "Placeholder package leaked: " + rel)
    actual = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    require(actual == paths | {"eden-project.json"}, "Unexpected generated files")
    require(len(actual) == (38 if audio else 32), "Unexpected file count")
    require(any(p.endswith("AudioController.kt") for p in paths) == audio, "Audio selection mismatch")
    require(not any(p.startswith("app/src/main/res/raw/") for p in paths), "Unexpected runtime audio")
    require(hashlib.sha256((root / "gradle/wrapper/gradle-wrapper.jar").read_bytes()).hexdigest() == "621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8", "Wrapper JAR mismatch")
    require(os.access(root / "gradlew", os.X_OK), "Wrapper launcher not executable")
    print(f"GENERATED_SOURCE PASS: {variant}, {package}, {len(actual)} files", flush=True)
elif sys.argv[1:] == ["apk"]:
    apk = root / "app/build/outputs/apk/debug/app-debug.apk"
    test_apk = root / "app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk"
    aapt = Path(os.environ["ANDROID_HOME"]) / "build-tools/36.0.0/aapt"
    badging = subprocess.check_output([str(aapt), "dump", "badging", str(apk)], text=True)
    require("package: name='" + package + ".debug'" in badging, "APK identity mismatch")
    require("application-label:'" + manifest["title"] + "'" in badging, "APK label mismatch")
    require("android.permission.INTERNET" not in badging, "Unexpected network permission")
    with zipfile.ZipFile(apk) as z:
        require(not any("starter_test_tone" in n for n in z.namelist()), "Test tone in runtime APK")
    with zipfile.ZipFile(test_apk) as z:
        require(any("starter_test_tone" in n for n in z.namelist()) == audio, "Test APK tone mismatch")
    print(f"GENERATED_APK PASS: {variant}, correct package and label, fixture isolation", flush=True)
else:
    raise SystemExit("Unknown verification mode")
