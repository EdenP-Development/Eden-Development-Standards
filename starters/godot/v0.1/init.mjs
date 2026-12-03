// Node 22, local-only generator. No engine downloads, git, signing or publication.
import {mkdir,readFile,writeFile,lstat} from 'node:fs/promises';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=dirname(fileURLToPath(import.meta.url));
const required=['.gitignore','assets/README.md','project.godot','scenes/main.gd','scenes/main.tscn','systems/action_edges.gd','systems/counter.gd','systems/foreground_gate.gd','systems/local_store.gd','systems/preferences.gd','systems/viewport_fit.gd','tests/foundation_test.gd','tests/input_test.gd','tests/lifecycle_test.gd','tests/restart_test.gd','tests/storage_test.gd'];
const optional={audio:['systems/local_audio.gd','tests/audio_test.gd']};
const reserved=/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i;
export async function initialize({title,id,destination,modules=[]}){
 if(typeof title!=='string'||title!==title.trim()||!title||title.length>80||!/^[\p{L}\p{N} .,!&()+-]+$/u.test(title))throw Error('Title must be 1–80 letters, numbers or simple punctuation');
 if(typeof id!=='string'||!/^[a-z][a-z0-9-]{1,62}$/.test(id)||reserved.test(id)||id==='eden-starter-demo')throw Error('Choose a unique lowercase project ID, 2–63 characters, not reserved');
 if(typeof destination!=='string'||!destination.trim())throw Error('Destination required');
 if(!Array.isArray(modules)||modules.some(m=>m!=='audio')||new Set(modules).size!==modules.length)throw Error('Only optional module audio is supported');
 const chosen=['storage','preferences','lifecycle','input','viewport',...modules];
 const out=resolve(destination),payload=new Map();
 const paths=[...required,...modules.flatMap(m=>optional[m])];
 for(const path of paths){
  const source=join(root,path);
  if(!(await lstat(source)).isFile())throw Error('Expected regular source file: '+path);
  let bytes=await readFile(source);
  if(path==='project.godot'){
   let value=bytes.toString('utf8');
   if(!value.includes('config/name="Eden Godot Starter Demo"')||!value.includes('config/custom_user_dir_name="eden-starter-demo"'))throw Error('Expected identity placeholders missing');
   value=value.replace('config/name="Eden Godot Starter Demo"',()=> 'config/name='+JSON.stringify(title)).replace('config/custom_user_dir_name="eden-starter-demo"',()=> 'config/custom_user_dir_name='+JSON.stringify('eden-project-'+id));
   bytes=Buffer.from(value);
  }
  if(path==='scenes/main.tscn'){
   let value=bytes.toString('utf8');
   if(!value.includes('text = "Godot starter demo"'))throw Error('Expected scene title missing');
   bytes=Buffer.from(value.replace('text = "Godot starter demo"',()=> 'text = '+JSON.stringify(title)));
  }
  payload.set(path,bytes);
 }
 const expected=modules.includes('audio')?62:48;
 payload.set('README.md',Buffer.from('# '+title+'\n\nGenerated Godot 4.5.1 GDScript foundation. Import project.godot and run F5. Replace the counter with product gameplay. Use a unique project ID and record exact hub source revision. Optional audio is not automatically wired. No proving ground, imported creative assets, export configuration, signing or Git setup.\n\nTests: use a fresh disposable user-data environment, set EDEN_DISPOSABLE_CI=1 explicitly, then godot --headless --path . --import and godot --headless --path . --script tests/foundation_test.gd; similarly run storage_test.gd, lifecycle_test.gd, input_test.gd'+(modules.includes('audio')?', audio_test.gd':'')+'. Restart test requires separate write/read invocations and exact byte comparison; invalid mode requires a fresh fixture. Never run tests against valued data. See pinned hub CI for complete procedure. Expected '+expected+' cases. Headless acceptance does not establish graphical, physical or export readiness.\n'));
 payload.set('PROJECT_HANDOFF.md',Buffer.from('# Project handoff\n\nProduct: '+title+'\nID: '+id+'\nUser directory: eden-project-'+id+'\nStarter: eden-godot/0.1\nModules: '+chosen.join(', ')+'\nStatus: generated; independent acceptance pending. Record pinned hub source revision, product brief, asset rights, data strategy, target platforms and release gates.\n'));
 const manifest={schema:1,starter:'eden-godot/0.1',engine:'4.5.1-stable',title,id,userDirectory:'eden-project-'+id,modules:chosen,assets:[],expectedCases:expected,files:[...payload].map(([path,bytes])=>({path,sha256:createHash('sha256').update(bytes).digest('hex')}))};
 payload.set('eden-project.json',Buffer.from(JSON.stringify(manifest,null,2)+'\n'));
 await mkdir(out);
 try{for(const [path,bytes] of payload){const target=join(out,path);await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes,{flag:'wx'});}}
 catch(e){throw Error('Generation incomplete; inspect newly created directory '+out,{cause:e});}
 return {destination:out,id,modules:chosen,files:payload.size,expectedCases:expected};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [title,id,destination,...modules]=process.argv.slice(2);
 try{console.log(JSON.stringify(await initialize({title,id,destination,modules}),null,2));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
