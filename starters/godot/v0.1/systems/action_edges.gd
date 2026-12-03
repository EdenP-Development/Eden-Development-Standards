extends RefCounted
## One-shot action adapter for native InputMap events. No held-state polling.
## Release events rearm each physical source; interruption clears pending edges.
var _active := false
var _held: Dictionary = {}
var _pending: Dictionary = {}

func set_active(value: bool) -> void:
	if _active == value:
		return
	_active = value
	_pending.clear()
	# Keep held sources across interruption until an actual release arrives.
	# A product may explicitly reset on device removal or scene destruction.

func feed(event: InputEvent, action: StringName, source: String) -> bool:
	if source.is_empty() or not InputMap.has_action(action):
		return false
	var key := [action, source]
	if event.is_action_released(action):
		_held.erase(key)
		return false
	if not event.is_action_pressed(action, false):
		return false
	if _held.has(key):
		return false
	_held[key] = true
	if not _active:
		return false
	_pending[action] = true
	return true

func consume(action: StringName) -> bool:
	if not _active or not _pending.has(action):
		return false
	_pending.erase(action)
	return true

func reset() -> void:
	_held.clear()
	_pending.clear()
