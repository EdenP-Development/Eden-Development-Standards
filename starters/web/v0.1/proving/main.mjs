import {createStore} from '../src/storage.mjs';
import {defaultSettings,validSettings} from '../src/settings.mjs';
import {createLoop} from '../src/lifecycle.mjs';
import {createSaveTransfer} from '../src/save-transfer.mjs';
import {fitViewport,applyViewport,pointerToLogical} from '../src/viewport.mjs';
import {createActions,bindKeyboard,bindPointerButton} from '../src/input.mjs';
import {createAudio,defaultAudioSettings,validAudioSettings} from '../src/audio.mjs';
const $=id=>document.getElementById(id), status=t=>{$('status').textContent=t;};
const fallback={getItem(){throw Error()},setItem(){throw Error()}};
let storage;try{storage=localStorage;}catch{storage=fallback;}
const W=640,H=360,initial=()=>({x:80,y:180,score:0});
const valid=v=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Number.isFinite(v.x)&&v.x>=12&&v.x<=W-12&&Number.isFinite(v.y)&&v.y>=12&&v.y<=H-12&&Number.isSafeInteger(v.score)&&v.score>=0;
const clean=v=>({x:v.x,y:v.y,score:v.score});
const store=createStore(storage,'eden.proving.progress',1,valid,initial);
const backup=createStore(storage,'eden.proving.prior',1,valid,initial);
const prefStore=createStore(storage,'eden.proving.prefs',1,v=>validSettings(v)&&validAudioSettings(v.audio),()=>({...defaultSettings(),audio:defaultAudioSettings()}));
let state=clean(store.read().value), prefs=prefStore.read().value, pending=null, paused=false, phase=0;
const codec=createSaveTransfer({product:'eden.proving',version:1,validate:valid,maxBytes:4096});
const canvas=$('field'),ctx=canvas.getContext('2d'),actions=createActions(['left','right','up','down']);
const audio=createAudio({createMedia:url=>new Audio(url),settings:prefs.audio});
const enabled=()=>!paused&&!document.hidden;
const disposeKey=bindKeyboard({target:canvas,windowTarget:window,documentTarget:document,actions,bindings:{ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'},enabled});
const disposers=[...document.querySelectorAll('[data-dir]')].map(el=>bindPointerButton({element:el,actions,action:el.dataset.dir,id:el.dataset.dir,enabled}));
let view;
function draw(){if(!view)return;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);applyViewport(canvas,ctx,view);ctx.fillStyle='#e0e9e1';ctx.fillRect(0,0,W,H);ctx.fillStyle='#b27635';ctx.beginPath();ctx.arc(state.score%2===0?560:80,180,prefs.reduceMotion||matchMedia('(prefers-reduced-motion: reduce)').matches?12:12+2*Math.sin(phase),0,Math.PI*2);ctx.fill();ctx.fillStyle='#285e70';ctx.fillRect(state.x-10,state.y-10,20,20);$('position').textContent=Math.round(state.x)+','+Math.round(state.y);$('score').textContent=state.score;}
function resize(){const r=canvas.getBoundingClientRect();if(r.width&&r.height){view=fitViewport({width:r.width,height:r.height,logicalWidth:W,logicalHeight:H,dpr:devicePixelRatio||1});draw();}}
const observer=new ResizeObserver(resize);observer.observe(canvas);
function move(dx,dy){const oldX=state.x,oldY=state.y;state.x=Math.max(12,Math.min(W-12,state.x+dx));state.y=Math.max(12,Math.min(H-12,state.y+dy));if(state.x===oldX&&state.y===oldY)return;const tx=state.score%2===0?560:80;if(Math.hypot(state.x-tx,state.y-180)<24&&state.score<Number.MAX_SAFE_INTEGER)state.score++;}
const loop=createLoop({request:f=>requestAnimationFrame(f),cancel:id=>cancelAnimationFrame(id),visible:enabled,subscribe:f=>{document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f);},update:dt=>{phase+=dt*4;move((Number(actions.isDown('right'))-Number(actions.isDown('left')))*200*dt,(Number(actions.isDown('down'))-Number(actions.isDown('up')))*200*dt);draw();}});
canvas.addEventListener('pointerdown',e=>{if(enabled()&&view){const p=pointerToLogical(view,canvas.getBoundingClientRect(),e.clientX,e.clientY);if(p){move(p.x-state.x,p.y-state.y);draw();}}});
for(const el of document.querySelectorAll('[data-dir]'))el.addEventListener('click',e=>{if(e.detail===0&&enabled()){const dir=el.dataset.dir;move(dir==='left'?-16:dir==='right'?16:0,dir==='up'?-16:dir==='down'?16:0);draw();}});
function save(){const r=store.write(clean(state));status(r.status==='ok'?'Progress saved.':'Not saved; existing data preserved.');return r;}
$('save').onclick=save;
function syncPause(){actions.releaseAll();audio.setHidden(!enabled());if(enabled())loop.start();else loop.stop();$('pause').textContent=paused?'Resume':'Pause';}
$('pause').onclick=()=>{paused=!paused;syncPause();};
document.addEventListener('visibilitychange',syncPause);
function showPrefs(){$('motion').checked=prefs.reduceMotion;$('music').value=prefs.audio.music*100;$('effects').value=prefs.audio.effects*100;$('mute').checked=prefs.audio.muted;}
function changePrefs(){prefs={reduceMotion:$('motion').checked,audio:{music:Number($('music').value)/100,effects:Number($('effects').value)/100,muted:$('mute').checked}};audio.setSettings(prefs.audio);status(prefStore.write(prefs).status==='ok'?'Preferences saved.':'Preferences not saved.');draw();}
for(const id of ['motion','music','effects','mute'])$(id).addEventListener('change',changePrefs);
// Original synthetic test tone: PCM WAV generated locally, no creative library asset.
function tone(){const n=8000,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);const str=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));str(0,'RIFF');v.setUint32(4,36+n*2,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.round(1800*Math.sin(2*Math.PI*440*i/8000)*Math.min(1,i/80,(n-i)/80)),true);return URL.createObjectURL(new Blob([buf],{type:'audio/wav'}));}
const toneUrl=tone();
$('tone').onclick=async()=>status('Effect: '+(await audio.playEffect(toneUrl)).status);
$('musicPlay').onclick=async()=>status('Music: '+(await audio.playMusic(toneUrl)).status);
$('musicStop').onclick=()=>{audio.stopMusic();status('Music stopped.');};
function invalidate(){pending=null;$('restore').disabled=true;$('previewStatus').textContent='';}
$('transfer').addEventListener('input',invalidate);
$('export').onclick=()=>{invalidate();const r=codec.encode(clean(state));if(r.status==='ok')$('transfer').value=r.text;else status('Export failed.');};
$('preview').onclick=()=>{invalidate();const r=codec.decode($('transfer').value);if(r.status==='ok'){pending=clean(r.value);$('restore').disabled=false;$('previewStatus').textContent='Restore candidate: '+pending.score+' collected.';}else $('previewStatus').textContent='Rejected: '+r.status;};
$('restore').onclick=()=>{if(!pending)return;const candidate=pending;invalidate();const before=store.read();if(!['ok','empty'].includes(before.status)||backup.write(clean(state)).status!=='ok'||store.write(candidate).status!=='ok'){status('Restore blocked; existing progress preserved.');return;}state=candidate;draw();status('Restored; prior progress backed up locally.');};
showPrefs();resize();syncPause();
window.addEventListener('pagehide',e=>{if(e.persisted){loop.stop();actions.releaseAll();audio.setHidden(true);return;}loop.dispose();disposeKey();disposers.forEach(f=>f());observer.disconnect();audio.dispose();URL.revokeObjectURL(toneUrl);});
window.addEventListener('pageshow',e=>{if(e.persisted)syncPause();});
