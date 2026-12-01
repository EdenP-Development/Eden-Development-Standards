// Optional plaintext JSON transfer for non-sensitive, product-owned data.
// Parsing never writes storage. The consumer must preview, confirm and preserve its prior save.
export function createSaveTransfer({ product, version, validate, maxBytes = 1048576 }) {
  if (typeof product !== 'string' || !product.trim() || !Number.isSafeInteger(version) || version < 1 || typeof validate !== 'function' || !Number.isSafeInteger(maxBytes) || maxBytes < 1) throw new TypeError('Invalid transfer contract');
  const fits = text => new TextEncoder().encode(text).byteLength <= maxBytes;
  function decode(text) {
    if (typeof text !== 'string') return {status:'invalid'};
    if (text.length > maxBytes || !fits(text)) return {status:'too_large'};
    try {
      const record = JSON.parse(text);
      if (!record || Array.isArray(record) || typeof record !== 'object' || record.format !== 'eden-save' || !Object.hasOwn(record,'value')) return {status:'invalid'};
      if (record.product !== product) return {status:'wrong_product'};
      if (record.version !== version) return {status:'unsupported_version'};
      if (!validate(record.value)) return {status:'invalid'};
      return {status:'ok',value:record.value};
    } catch { return {status:'invalid'}; }
  }
  function encode(value) {
    try {
      if (!validate(value)) return {status:'invalid'};
      const text = JSON.stringify({format:'eden-save',product,version,value});
      const check = decode(text);
      return check.status === 'ok' ? {status:'ok',text} : {status:check.status};
    } catch { return {status:'invalid'}; }
  }
  return {encode,decode};
}
