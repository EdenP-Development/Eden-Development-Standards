import test from 'node:test';
import assert from 'node:assert/strict';
import {createAudio,defaultAudioSettings,validAudioSettings} from '../src/audio.mjs';
function fixture({play}={}){
 const items=[];
 const createMedia=url=>{
  const listeners=new Map();
  const media={url,volume:1,loop:false,pauses:0,loads:0,plays:0,removed:false,
   addEventListener(n,f){listeners.set(n,f);},removeEventListener(n,f){if(listeners.get(n)===f)listeners.delete(n);},
   emit(n){listeners.get(n)?.();},play(){this.plays++;return play?play(this):Promise.resolve();},
   pause(){this.pauses++;},removeAttribute(n){if(n==='src')this.removed=true;},load(){this.loads++;}
  };items.push(media);return media;
 };return {items,createMedia};
}
test('valid settings and defensive copy',()=>{const f=fixture();const a=createAudio(f);assert.ok(validAudioSettings(defaultAudioSettings()));assert.equal(a.setSettings({music:2,effects:0,muted:false}),false);const p=a.settings();p.music=0;assert.equal(a.settings().music,.7);assert.equal(f.items.length,0);});
test('independent channels and mute',async()=>{const f=fixture();const a=createAudio(f);assert.equal((await a.playMusic('music')).status,'playing');await a.playEffect('effect');assert.deepEqual(f.items.map(x=>x.volume),[.7,.8]);assert.ok(a.setSettings({music:.2,effects:.4,muted:true}));assert.deepEqual(f.items.map(x=>x.volume),[0,0]);a.setSettings({music:.2,effects:.4,muted:false});assert.deepEqual(f.items.map(x=>x.volume),[.2,.4]);a.dispose();});
test('autoplay rejection cleaned up',async()=>{const f=fixture({play:()=>Promise.reject(Object.assign(Error(),{name:'NotAllowedError'}))});const a=createAudio(f);assert.equal((await a.playMusic('music')).status,'blocked');assert.ok(f.items[0].removed);});
test('replacing music and stopping',async()=>{const f=fixture();const a=createAudio(f);await a.playMusic('one');await a.playMusic('two');assert.ok(f.items[0].removed);assert.equal(f.items[1].loop,true);a.stopMusic();assert.ok(f.items[1].removed);});
test('effect budget and completion cleanup',async()=>{const f=fixture();const a=createAudio({...f,maxEffects:1});await a.playEffect('one');assert.equal((await a.playEffect('two')).status,'limit');f.items[0].emit('ended');assert.ok(f.items[0].removed);assert.equal((await a.playEffect('two')).status,'playing');a.dispose();});
test('background stops all and foreground never autoplays',async()=>{const f=fixture();const a=createAudio(f);await a.playMusic('music');await a.playEffect('effect');a.setHidden(true);assert.ok(f.items.every(x=>x.removed));assert.equal((await a.playEffect('new')).status,'inactive');a.setHidden(false);assert.equal(f.items.length,2);a.dispose();});
test('late play resolution cannot restart disposed media',async()=>{let resolve;const f=fixture({play:()=>new Promise(r=>resolve=r)});const a=createAudio(f);const pending=a.playMusic('music');a.dispose();resolve();assert.equal((await pending).status,'cancelled');assert.ok(f.items[0].pauses>=2);assert.equal((await a.playMusic('new')).status,'inactive');});
test('play failure and media error cleanup',async()=>{const f=fixture({play:()=>Promise.reject(Error('decode'))});const a=createAudio(f);assert.equal((await a.playEffect('bad')).status,'failed');assert.ok(f.items[0].removed);const g=fixture();const b=createAudio(g);await b.playMusic('music');g.items[0].emit('error');assert.ok(g.items[0].removed);b.dispose();});
