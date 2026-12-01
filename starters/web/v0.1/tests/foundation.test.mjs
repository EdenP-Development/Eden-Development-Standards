import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/storage.mjs';
import { defaultSettings, validSettings } from '../src/settings.mjs';
import { createLoop } from '../src/lifecycle.mjs';
function memory() { const m = new Map(); return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}; }
const make = s => createStore(s,'test',1,v=>Number.isSafeInteger(v)&&v>=0,()=>0);
test('empty defaults and persistent round trip',()=>{const s=memory();assert.deepEqual(make(s).read(),{status:'empty',value:0});assert.equal(make(s).write(9).status,'ok');assert.equal(make(s).read().value,9);});
test('wrong version preserved',()=>{const s=memory();const raw='{"version":2,"value":8}';s.setItem('test',raw);assert.equal(make(s).read().status,'invalid');assert.equal(make(s).write(3).status,'blocked');assert.equal(s.getItem('test'),raw);});
test('malformed data preserved',()=>{const s=memory();s.setItem('test','broken');assert.equal(make(s).write(1).status,'blocked');assert.equal(s.getItem('test'),'broken');});
test('invalid values rejected',()=>{const s=memory();assert.equal(make(s).write(-1).status,'invalid');assert.equal(s.getItem('test'),null);});
test('unavailable storage and quota handled',()=>{assert.equal(make({getItem(){throw Error();}}).read().status,'unavailable');assert.equal(make({getItem:()=>null,setItem(){throw Error();}}).write(1).status,'unavailable');});
test('settings validation',()=>{assert.ok(validSettings(defaultSettings()));assert.equal(validSettings({reduceMotion:'false'}),false);assert.equal(validSettings(null),false);});
test('loop clamps delta and pauses while hidden',()=>{let id=0, shown=true, change, unsub=false;const frames=new Map(),dt=[];const loop=createLoop({request:f=>{frames.set(++id,f);return id;},cancel:i=>frames.delete(i),visible:()=>shown,subscribe:f=>{change=f;return()=>{unsub=true;};},update:d=>dt.push(d)});function tick(t){const [i,f]=frames.entries().next().value;frames.delete(i);f(t);}loop.start();loop.start();assert.equal(frames.size,1);tick(10);tick(1010);assert.deepEqual(dt,[0,.1]);shown=false;change();assert.equal(frames.size,0);shown=true;change();tick(10000);assert.equal(dt.at(-1),0);loop.dispose();assert.equal(frames.size,0);assert.ok(unsub);});
