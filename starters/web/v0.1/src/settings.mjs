export const defaultSettings = () => ({ reduceMotion: false });
export function validSettings(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && typeof value.reduceMotion === 'boolean';
}
