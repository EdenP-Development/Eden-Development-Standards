extends Control

const Counter = preload("res://systems/counter.gd")
const Store = preload("res://systems/local_store.gd")
var counter := Counter.new()
# Tests may select a separate fixture before adding the scene to the tree.
var record_path := "user://progress.record"
var store: RefCounted
var writable := false
var known := false

@onready var count_label: Label = $Center/Content/Count
@onready var increment_button: Button = $Center/Content/Increment
@onready var status_label: Label = $Center/Content/Status

func _validate(value: Variant) -> bool:
	if not value is String or not value.is_valid_int():
		return false
	var n: int = int(value)
	return n >= 0 and n <= Counter.MAX_COUNT and str(n) == value

func _ready() -> void:
	store = Store.new(record_path, 1, _validate)
	increment_button.pressed.connect(_increment)
	var result: Dictionary = store.read()
	_apply_read(result)
	writable = known and not FileAccess.file_exists(record_path + ".pending") and not DirAccess.dir_exists_absolute(record_path + ".pending")
	status_label.text = "Progress ready." if writable else "Progress unavailable. Existing record preserved."
	_refresh()

func _apply_read(result: Dictionary) -> void:
	known = result.status in [Store.Status.OK, Store.Status.EMPTY]
	if result.status == Store.Status.OK:
		counter.restore(int(result.value))
	elif result.status == Store.Status.EMPTY:
		counter.restore(0)

func _increment() -> void:
	if not writable:
		return
	# Compute a candidate without awarding progress until storage confirms it.
	var before: Dictionary = store.read()
	if before.status not in [Store.Status.OK, Store.Status.EMPTY]:
		_apply_read(before)
		writable = false
		status_label.text = "Progress unavailable. Existing record preserved."
		_refresh()
		return
	var previous: int = int(before.get("value", "0"))
	var candidate: int = mini(previous + 1, Counter.MAX_COUNT)
	var result: int = store.write(str(candidate))
	var after: Dictionary = store.read()
	_apply_read(after)
	writable = result == Store.Status.OK and after.status == Store.Status.OK and after.get("value") == str(candidate)
	status_label.text = "Saved locally." if writable else "Save unavailable. Restart to inspect progress."
	_refresh()

func _refresh() -> void:
	count_label.text = "Count: %d" % counter.value() if known else "Count: unavailable"
	increment_button.disabled = not writable
