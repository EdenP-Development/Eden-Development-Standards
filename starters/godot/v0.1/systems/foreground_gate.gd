extends RefCounted
## Main-thread ownership only. Lease changes invalidate stale callbacks.
var _active := false
var _closed := false
var _epoch: int = 0

func set_active(value: bool) -> void:
	if _closed or _active == value:
		return
	_active = value
	_epoch += 1

func current() -> int:
	return _epoch if _active and not _closed else -1

func accepts(lease: int) -> bool:
	return lease >= 0 and current() == lease

func close() -> void:
	set_active(false)
	_closed = true
