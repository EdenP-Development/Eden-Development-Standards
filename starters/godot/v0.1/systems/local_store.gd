extends RefCounted
## Small non-sensitive records. One owner per path, no concurrent writers.
## A staged file is verified before rename; unsupported/invalid records block writes.
enum Status { EMPTY, OK, INVALID, UNSUPPORTED, UNAVAILABLE, BLOCKED }
const MAX_BYTES := 65536
var _path: String
var _version: int
var _validate: Callable

func _init(path: String, version: int, validator: Callable) -> void:
	_path = path
	_version = version
	_validate = validator

func _valid_config() -> bool:
	return _path.begins_with("user://") and not _path.contains("..") and not _path.contains("\\") and _path.ends_with(".record") and _version > 0 and _validate.is_valid()

func _decode(bytes: PackedByteArray) -> Dictionary:
	if bytes.size() > MAX_BYTES:
		return {"status": Status.INVALID}
	var text := bytes.get_string_from_utf8()
	if text.to_utf8_buffer() != bytes:
		return {"status": Status.INVALID}
	var json := JSON.new()
	if json.parse(text) != OK or not json.data is Dictionary:
		return {"status": Status.INVALID}
	var envelope: Dictionary = json.data
	if envelope.size() != 3 or envelope.get("format") != "eden-local" or not envelope.has("version") or not envelope.has("value"):
		return {"status": Status.INVALID}
	if not envelope.version is String:
		return {"status": Status.INVALID}
	if envelope.version != str(_version):
		return {"status": Status.UNSUPPORTED}
	if not _validate.call(envelope.value):
		return {"status": Status.INVALID}
	return {"status": Status.OK, "value": envelope.value}

func _read_path(path: String) -> Dictionary:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {"status": Status.UNAVAILABLE}
	var length := file.get_length()
	if length > MAX_BYTES:
		file.close()
		return {"status": Status.INVALID}
	var bytes := file.get_buffer(length)
	file.close()
	if bytes.size() != length:
		return {"status": Status.UNAVAILABLE}
	return _decode(bytes)

func read() -> Dictionary:
	if not _valid_config():
		return {"status": Status.UNAVAILABLE}
	if not FileAccess.file_exists(_path):
		# Never silently discard an interrupted write or an unexpected directory.
		if FileAccess.file_exists(_path + ".pending") or DirAccess.dir_exists_absolute(_path) or DirAccess.dir_exists_absolute(_path + ".pending"):
			return {"status": Status.UNAVAILABLE}
		return {"status": Status.EMPTY}
	return _read_path(_path)

func write(value: Variant) -> int:
	var previous := read()
	if previous.status not in [Status.EMPTY, Status.OK]:
		return Status.BLOCKED
	if not _validate.call(value):
		return Status.INVALID
	var bytes := JSON.stringify({"format": "eden-local", "version": str(_version), "value": value}).to_utf8_buffer()
	if _decode(bytes).status != Status.OK:
		return Status.INVALID
	var pending := _path + ".pending"
	# Preserve any interrupted staging file for explicit recovery rather than overwriting it.
	if FileAccess.file_exists(pending) or DirAccess.dir_exists_absolute(pending):
		return Status.BLOCKED
	var file := FileAccess.open(pending, FileAccess.WRITE)
	if file == null:
		return Status.UNAVAILABLE
	file.store_buffer(bytes)
	file.flush()
	var result := file.get_error()
	file.close()
	if result != OK or _read_path(pending).status != Status.OK or FileAccess.get_file_as_bytes(pending) != bytes:
		return Status.UNAVAILABLE
	if DirAccess.rename_absolute(pending, _path) != OK:
		return Status.UNAVAILABLE
	if FileAccess.get_file_as_bytes(_path) != bytes:
		return Status.UNAVAILABLE
	return Status.OK
