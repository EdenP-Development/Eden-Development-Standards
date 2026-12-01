import { createStore } from './storage.mjs';
import { defaultSettings, validSettings } from './settings.mjs';
const status = document.querySelector('#status');
const fallback = { getItem() { throw Error('Storage unavailable'); }, setItem() { throw Error('Storage unavailable'); } };
let storage;
try { storage = window.localStorage; } catch { storage = fallback; }
// Replace these namespaces before adopting in a real project.
const progress = createStore(storage, 'eden.web.demo.progress', 1, v => Number.isSafeInteger(v) && v >= 0, () => 0);
const preferences = createStore(storage, 'eden.web.demo.settings', 1, validSettings, defaultSettings);
let count = progress.read().value;
let settings = preferences.read().value;
const output = document.querySelector('#count'), motion = document.querySelector('#motion');
function render() { output.value = String(count); motion.checked = settings.reduceMotion; }
function report(result) { status.textContent = result.status === 'ok' ? 'Saved locally.' : 'Not saved; existing data was not reset.'; }
document.querySelector('#increment').addEventListener('click', () => {
  if (count < Number.MAX_SAFE_INTEGER) count++;
  report(progress.write(count)); render();
});
motion.addEventListener('change', () => { settings = { reduceMotion: motion.checked }; report(preferences.write(settings)); render(); });
render();
if ([progress.read(), preferences.read()].some(r => !['ok','empty'].includes(r.status))) status.textContent = 'Existing storage could not be read. Changes may not be saved.';
