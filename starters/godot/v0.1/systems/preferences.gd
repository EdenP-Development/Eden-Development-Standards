extends RefCounted
## Separate non-sensitive preference record. Invalid records remain untouched.
const Store = preload("res://systems/local_store.gd")
var _store: RefCounted
var reduce_motion: bool = false
var writable: bool = false

func _init(path: String) -> void:
	_store = Store.new(path, 1, _validate)
	_load()

func _validate(value: Variant) -> bool:
	return value is bool

func _load() -> void:
	var result: Dictionary = _store.read()
	writable = result.status in [Store.Status.EMPTY, Store.Status.OK]
	reduce_motion = bool(result.get("value", false)) if writable else false

func set_reduce_motion(value: bool) -> bool:
	if not writable:
		return false
	var result: int = _store.write(value)
	_load()
	writable = writable and result == Store.Status.OK
	return writable and reduce_motion == value

func motion_allowed(system_allows_motion: bool) -> bool:
	# Unknown preferences conservatively suppress optional motion.
	return writable and system_allows_motion and not reduce_motion
