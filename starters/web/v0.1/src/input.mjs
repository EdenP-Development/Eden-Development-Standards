// Optional semantic actions, with independent input sources.
// Bind adapters only to the intended gameplay surface.
export function createActions(names) {
  if (!Array.isArray(names) || names.some(n=>typeof n!=='string'||!n.trim()) || new Set(names).size!==names.length) throw new TypeError('Invalid actions');
  const sources=new Map(names.map(n=>[n,new Set()]));
  const pressed=new Set(), released=new Set();
  function set(action,source,down) {
    const active=sources.get(action);
    if (!active || typeof source!=='string'||!source||typeof down!=='boolean') return false;
    const before=active.size>0;
    if(down) active.add(source); else active.delete(source);
    const after=active.size>0;
    if(!before&&after) pressed.add(action);
    if(before&&!after) released.add(action);
    return true;
  }
  function releaseAll() {
    for(const [action,active] of sources) {
      if(active.size) released.add(action);
      active.clear();
    }
    pressed.clear();
  }
  return {
    set, releaseAll,
    isDown:action=>(sources.get(action)?.size??0)>0,
    consumePressed:action=>pressed.delete(action),
    consumeReleased:action=>released.delete(action)
  };
}
export function bindKeyboard({target,windowTarget,documentTarget,actions,bindings,enabled=()=>true}) {
  const held=new Map();
  const map=new Map(Object.entries(bindings));
  const editable=e=>e.target?.isContentEditable||['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target?.tagName);
  function down(e) {
    if(!enabled()||editable(e)||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||held.has(e.code)||!map.has(e.code)) return;
    const action=map.get(e.code),source='key:'+e.code;
    if(actions.set(action,source,true)) {held.set(e.code,action);e.preventDefault();}
  }
  function up(e) {
    if(!held.has(e.code))return;
    actions.set(held.get(e.code),'key:'+e.code,false);held.delete(e.code);
    if(!editable(e))e.preventDefault();
  }
  function reset() {for(const [code,action] of held)actions.set(action,'key:'+code,false);held.clear();actions.releaseAll();}
  function visibility(){if(documentTarget.hidden)reset();}
  target.addEventListener('keydown',down);
  windowTarget.addEventListener('keyup',up);
  windowTarget.addEventListener('blur',reset);
  documentTarget.addEventListener('visibilitychange',visibility);
  return ()=>{reset();target.removeEventListener('keydown',down);windowTarget.removeEventListener('keyup',up);windowTarget.removeEventListener('blur',reset);documentTarget.removeEventListener('visibilitychange',visibility);};
}
export function bindPointerButton({element,actions,action,id,enabled=()=>true}) {
  if(typeof id!=='string'||!id)throw new TypeError('Unique control ID required');
  const active=new Set();
  const source=p=>'pointer:'+id+':'+p;
  function down(e){
    if(!enabled()||e.defaultPrevented||e.button!==0||active.has(e.pointerId))return;
    if(!actions.set(action,source(e.pointerId),true))return;
    try{element.setPointerCapture(e.pointerId);}
    catch{actions.set(action,source(e.pointerId),false);return;}
    active.add(e.pointerId);
    e.preventDefault();
  }
  function end(e){if(active.delete(e.pointerId))actions.set(action,source(e.pointerId),false);}
  const listeners=[['pointerdown',down],['pointerup',end],['pointercancel',end],['lostpointercapture',end]];
  for(const [name,fn] of listeners)element.addEventListener(name,fn);
  return ()=>{for(const p of active){actions.set(action,source(p),false);try{element.releasePointerCapture(p);}catch{}}active.clear();for(const [name,fn] of listeners)element.removeEventListener(name,fn);};
}
