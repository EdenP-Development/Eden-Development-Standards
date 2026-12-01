// Local, non-sensitive data only. Invalid or unknown-version records are never overwritten by this adapter.
export function createStore(storage, key, version, validate, defaults) {
  if (!key || !Number.isSafeInteger(version) || version < 1) throw new TypeError('Invalid store identity');
  function read() {
    try {
      const raw = storage.getItem(key);
      if (raw === null) return { status: 'empty', value: defaults() };
      const entry = JSON.parse(raw);
      if (entry === null || entry.version !== version || !validate(entry.value)) return { status: 'invalid', value: defaults() };
      return { status: 'ok', value: entry.value };
    } catch { return { status: 'unavailable', value: defaults() }; }
  }
  function write(value) {
    const before = read();
    if (!['empty','ok'].includes(before.status)) return { status: 'blocked' };
    try {
      if (!validate(value)) return { status: 'invalid' };
      storage.setItem(key, JSON.stringify({ version, value }));
      return { status: 'ok' };
    } catch { return { status: 'unavailable' }; }
  }
  return { read, write };
}
