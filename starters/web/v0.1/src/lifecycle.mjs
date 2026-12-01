// Optional frame loop. Supply browser APIs or test doubles; no global side effects on import.
export function createLoop({ request, cancel, visible, subscribe, update, maxDelta = 0.1 }) {
  let active = false, pending = null, last = null, generation = 0;
  function suspend() {
    generation++;
    if (pending !== null) cancel(pending);
    pending = null; last = null;
  }
  function schedule() {
    if (!active || !visible() || pending !== null) return;
    const ticket = generation;
    pending = request(time => {
      if (ticket !== generation) return;
      pending = null;
      if (!active || !visible()) { last = null; return; }
      const dt = last === null ? 0 : Math.max(0, Math.min(maxDelta, (time - last) / 1000));
      last = time;
      update(dt);
      schedule();
    });
  }
  const unsubscribe = subscribe(() => { suspend(); schedule(); });
  return {
    start() { active = true; schedule(); },
    stop() { active = false; suspend(); },
    dispose() { active = false; suspend(); unsubscribe(); }
  };
}
