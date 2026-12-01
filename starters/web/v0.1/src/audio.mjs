// Optional local media playback. Consumer supplies approved asset URLs and media factory.
// No autoplay on construction or visibility restoration.
export const defaultAudioSettings=()=>({music:0.7,effects:0.8,muted:false});
export function validAudioSettings(v){
  return !!v&&typeof v==='object'&&!Array.isArray(v)&&['music','effects'].every(k=>Number.isFinite(v[k])&&v[k]>=0&&v[k]<=1)&&typeof v.muted==='boolean';
}
export function createAudio({createMedia,settings=defaultAudioSettings(),maxEffects=8}){
  if(typeof createMedia!=='function'||!validAudioSettings(settings)||!Number.isSafeInteger(maxEffects)||maxEffects<1)throw new TypeError('Invalid audio contract');
  let prefs={...settings},music=null,hidden=false,disposed=false;
  const effects=new Set();
  function volume(entry){entry.media.volume=prefs.muted?0:prefs[entry.kind];}
  function stop(entry){
    if(!entry||entry.closed)return;
    entry.closed=true;
    for(const name of ['ended','error'])entry.media.removeEventListener(name,entry.finish);
    entry.media.pause();
    entry.media.removeAttribute('src');
    entry.media.load();
    effects.delete(entry);
    if(music===entry)music=null;
  }
  function make(url,kind,loop){
    const media=createMedia(url);
    const entry={media,kind,closed:false,finish:null};
    entry.finish=()=>stop(entry);
    media.loop=loop;
    volume(entry);
    for(const name of ['ended','error'])media.addEventListener(name,entry.finish);
    return entry;
  }
  async function play(entry){
    try{
      await entry.media.play();
      if(entry.closed||hidden||disposed){entry.media.pause();return {status:'cancelled'};}
      return {status:'playing'};
    }catch(e){
      stop(entry);
      return {status:e?.name==='NotAllowedError'?'blocked':'failed'};
    }
  }
  return {
    settings:()=>({...prefs}),
    setSettings(next){
      if(disposed||!validAudioSettings(next))return false;
      prefs={...next};
      if(music)volume(music);
      for(const entry of effects)volume(entry);
      return true;
    },
    async playMusic(url,{loop=true}={}){
      if(disposed||hidden)return {status:'inactive'};
      stop(music);
      try{music=make(url,'music',loop);return await play(music);}
      catch{return {status:'failed'};}
    },
    async playEffect(url){
      if(disposed||hidden)return {status:'inactive'};
      if(effects.size>=maxEffects)return {status:'limit'};
      try{const entry=make(url,'effects',false);effects.add(entry);return await play(entry);}
      catch{return {status:'failed'};}
    },
    stopMusic(){stop(music);},
    setHidden(value){
      if(disposed)return;
      hidden=Boolean(value);
      if(hidden){stop(music);for(const entry of [...effects])stop(entry);}
    },
    dispose(){
      if(disposed)return;
      disposed=true;stop(music);for(const entry of [...effects])stop(entry);
    }
  };
}
