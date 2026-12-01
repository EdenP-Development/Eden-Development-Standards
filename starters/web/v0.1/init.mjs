// Local-only project generator; no network, git, publishing or package installs.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=dirname(fileURLToPath(import.meta.url));
const core=['storage','settings','lifecycle'];
const optional=['save-transfer','viewport','input','audio'];
const escapeHtml=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function initialize({title,id,destination,modules=[]}){
 if(typeof title!=='string'||!title.trim()||title.length>100||/[\x00-\x1f\x7f]/.test(title))throw Error('Invalid title');
 if(typeof id!=='string'||!/^[a-z][a-z0-9-]{1,62}$/.test(id))throw Error('Use a lowercase project ID of 2–63 letters, numbers or hyphens');
 if(typeof destination!=='string'||!destination.trim())throw Error('Destination required');
 if(!Array.isArray(modules)||modules.some(m=>!optional.includes(m))||new Set(modules).size!==modules.length)throw Error('Unknown or repeated optional module');
 const chosen=[...core,...optional.filter(m=>modules.includes(m))],out=resolve(destination);
 const items=['styles/main.css','assets/README.md','tests/foundation.test.mjs',...chosen.map(m=>'src/'+m+'.mjs'),...chosen.filter(m=>optional.includes(m)).map(m=>'tests/'+m+'.test.mjs')];
 // Read source before creating the destination; never overwrite an existing directory.
 const payload=new Map();
 for(const path of items)payload.set(path,await readFile(join(root,path)));
 const html=(await readFile(join(root,'index.html'),'utf8')).replaceAll('Web starter demo',()=>escapeHtml(title));
 const main=(await readFile(join(root,'src/main.mjs'),'utf8')).replaceAll('eden.web.demo.',()=> 'eden.project.'+id+'.');
 payload.set('index.html',Buffer.from(html));payload.set('src/main.mjs',Buffer.from(main));
 // Optional modules remain unconnected until the product explicitly uses them.
 const manifest={schema:1,starter:'eden-web/0.1',title,id,modules:chosen,assets:[],files:[...payload].map(([path,bytes])=>({path,sha256:createHash('sha256').update(bytes).digest('hex')}))};
 payload.set('eden-project.json',Buffer.from(JSON.stringify(manifest,null,2)+'\n'));
 payload.set('README.md',Buffer.from('# '+title+'\n\nGenerated local foundation. Run node --test tests/*.test.mjs with Node 22, then python -m http.server 8000 and open localhost:8000. Replace the counter with product logic. Optional modules are copied but not automatically activated. Review the Eden hub starter guide and rights before release. No runtime network dependencies.\n'));
 payload.set('PROJECT_HANDOFF.md',Buffer.from('# Current project handoff\n\nProduct: '+title+'\nID: '+id+'\nFoundation: eden-web/0.1\nSelected modules: '+chosen.join(', ')+'\nStatus: generated; product design, tests, licensing and release acceptance pending.\nNext: define product brief, replace demo, verify runtime.\nShared standards: https://github.com/EdenP-Development/Eden-Development-Standards\n'));
 payload.set('.gitignore',Buffer.from('node_modules/\n__pycache__/\n.env\n'));
 await mkdir(out); // Atomic exclusive directory creation; parent must exist.
 try{
  for(const [path,bytes] of payload){const dest=join(out,path);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes,{flag:'wx'});}
 }catch(e){throw new Error('Generation incomplete; inspect newly created directory '+out+' before retrying',{cause:e});}
 return {destination:out,modules:chosen,files:payload.size};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [title,id,destination,...modules]=process.argv.slice(2);
 try{console.log(JSON.stringify(await initialize({title,id,destination,modules}),null,2));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
