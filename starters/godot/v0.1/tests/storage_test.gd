extends SceneTree

const Store = preload("res://systems/local_store.gd")
const PATH := "user://port35-test.record"
var passed := 0
var failed := 0

func _initialize() -> void:
	call_deferred("_run")

func check(condition: bool, label: String) -> void:
	if condition:
		passed += 1
		print("PASS: ", label)
	else:
		failed += 1
		printerr("FAIL: ", label)

func validate(value: Variant) -> bool:
	# JSON uses numbers; use a canonical decimal string for exact integer data.
	if not value is String or not value.is_valid_int():
		return false
	var n := value.to_int()
	return n >= 0 and n <= 2147483647 and str(n) == value

func put(path: String, bytes: PackedByteArray) -> void:
	var file := FileAccess.open(path, FileAccess.WRITE)
	if file != null:
		file.store_buffer(bytes)
		file.close()

func _run() -> void:
	if OS.get_environment("EDEN_DISPOSABLE_CI") != "1":
		printerr("Explicit disposable test data opt-in required")
		quit(1)
		return
	if FileAccess.file_exists(PATH) or FileAccess.file_exists(PATH + ".pending"):
		printerr("Existing fixture; refusing to overwrite")
		quit(1)
		return
	var store := Store.new(PATH, 1, validate)
	check(store.read().status == Store.Status.EMPTY, "absent record")
	check(store.write("7") == Store.Status.OK, "initial write")
	var reopened := Store.new(PATH, 1, validate)
	check(reopened.read().get("value") == "7", "reopen exact value")
	check(store.write("8") == Store.Status.OK and reopened.read().get("value") == "8", "replace valid record")
	var prior := FileAccess.get_file_as_bytes(PATH)
	check(store.write("-1") == Store.Status.INVALID and FileAccess.get_file_as_bytes(PATH) == prior, "reject invalid payload")
	var future := Store.new(PATH, 2, validate)
	check(future.read().status == Store.Status.UNSUPPORTED and future.write("3") == Store.Status.BLOCKED and FileAccess.get_file_as_bytes(PATH) == prior, "future schema blocks overwrite")
	var malformed := "not json".to_utf8_buffer()
	put(PATH, malformed)
	check(store.read().status == Store.Status.INVALID and store.write("1") == Store.Status.BLOCKED and FileAccess.get_file_as_bytes(PATH) == malformed, "malformed preserved")
	var oversized := PackedByteArray()
	oversized.resize(Store.MAX_BYTES + 1)
	put(PATH, oversized)
	check(store.read().status == Store.Status.INVALID, "bounded record")
	put(PATH, prior)
	put(PATH + ".pending", "interrupted".to_utf8_buffer())
	check(store.read().get("value") == "8" and store.write("9") == Store.Status.BLOCKED and FileAccess.get_file_as_bytes(PATH + ".pending") == "interrupted".to_utf8_buffer(), "interrupted staging preserved")
	DirAccess.remove_absolute(PATH)
	check(store.read().status == Store.Status.UNAVAILABLE and store.write("1") == Store.Status.BLOCKED, "orphan staging blocks fresh write")
	DirAccess.remove_absolute(PATH + ".pending")
	print("EDEN_GODOT_STORAGE passed=%d failed=%d" % [passed, failed])
	quit(0 if failed == 0 and passed == 10 else 1)
