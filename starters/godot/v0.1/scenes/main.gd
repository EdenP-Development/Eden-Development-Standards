extends Control

const Counter = preload("res://systems/counter.gd")
const Store = preload("res://systems/local_store.gd")
const Preferences = preload("res://systems/preferences.gd")
const ForegroundGate = preload("res://systems/foreground_gate.gd")
var counter := Counter.new()
var preferences_path := "user://preferences.record"
var preferences: RefCounted
var gate := ForegroundGate.new()
const ActionEdges = preload("res://systems/action_edges.gd")
var action_edges := ActionEdges.new()
var _focused := true
var _resumed := true
# Tests may select a separate fixture before adding the scene to the tree.
var record_path := "user://progress.record"
var store: RefCounted
var writable := false
var known := false

@onready var count_label: Label = $Center/Content/Count
@onready var increment_button: Button = $Center/Content/Increment
@onready var status_label: Label = $Center/Content/Status
@onready var motion_toggle: CheckButton = $Center/Content/ReduceMotion
@onready var preference_status: Label = $Center/Content/PreferenceStatus

func _validate(value: Variant) -> bool:
	if not value is String or not value.is_valid_int():
		return false
	var n: int = int(value)
	return n >= 0 and n <= Counter.MAX_COUNT and str(n) == value

func _ready() -> void:
	preferences = Preferences.new(preferences_path)
	motion_toggle.toggled.connect(_set_motion)
	gate.set_active(_focused and _resumed)
	action_edges.set_active(gate.current() >= 0)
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
	if not writable or gate.current() < 0:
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
	increment_button.disabled = not writable or gate.current() < 0
	motion_toggle.set_pressed_no_signal(preferences.reduce_motion)
	motion_toggle.disabled = not preferences.writable or gate.current() < 0
	preference_status.text = "Preferences ready." if preferences.writable else "Preferences unavailable."

func _set_motion(value: bool) -> void:
	if gate.current() < 0 or not preferences.writable:
		_refresh()
		return
	preferences.set_reduce_motion(value)
	_refresh()

func _notification(what: int) -> void:
	match what:
		NOTIFICATION_APPLICATION_FOCUS_OUT:
			_focused = false
		NOTIFICATION_APPLICATION_FOCUS_IN:
			_focused = true
		NOTIFICATION_APPLICATION_PAUSED:
			_resumed = false
		NOTIFICATION_APPLICATION_RESUMED:
			_resumed = true
		_:
			return
	gate.set_active(_focused and _resumed)
	action_edges.set_active(gate.current() >= 0)
	if is_node_ready():
		_refresh()

func _input(event: InputEvent) -> void:
	# Observe releases even when controls consume the event. Only the dedicated
	# demo key is handled here; ordinary native buttons keep their own semantics.
	if event is InputEventKey and event.physical_keycode == KEY_I:
		var source: String = "keyboard:i"
		action_edges.feed(event, &"eden_demo_increment", source)
		if action_edges.consume(&"eden_demo_increment") and is_node_ready():
			_increment()
			get_viewport().set_input_as_handled()

func _exit_tree() -> void:
	action_edges.set_active(false)
	action_edges.reset()
	gate.close()
