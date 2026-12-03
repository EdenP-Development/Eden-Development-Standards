// Thin local-only dispatcher. Platform initializers remain authoritative.
import {readFile,lstat} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root=dirname(fileURLToPath(import.meta.url));
const platforms=new Map([
 ['web',{id:'lowercase project ID',optional:['save-transfer','viewport','input','audio']}],
 ['android',{id:'reverse-domain package (at least three segments)',optional:['audio']}],
 ['godot',{id:'lowercase project ID',optional:['audio']}]
]);
export function help(){
 return 'Usage: node eden-init.mjs <web|android|godot> "<title>" <id> <new-directory> [modules...]\n'+[...platforms].map(([p,v])=>p+': '+v.id+'; optional '+v.optional.join(', ')).join('\n')+'\nUse Node 22 and an existing destination parent. No installs, Git setup or publishing.\n';
}
export async function verifyBaseline(platform){
 if(!platforms.has(platform))throw Error('Unknown platform: '+platform);
 const receipt=JSON.parse(await readFile(join(root,'starters',platform+'-v1.0.json'),'utf8'));
 if(receipt.status!=='stable_ci_baseline'||receipt.release!=='eden-'+platform+'-starter/1.0'||! /^[a-f0-9]{40}$/.test(receipt.source_commit))throw Error('Invalid stable baseline receipt');
 const prefix='starters/'+platform+'/v0.1/';
 const workflow='.github/workflows/eden-'+platform+'-starter.yml';
 const paths=new Set();
 for(const item of receipt.files){
  if(typeof item.path!=='string'||(!item.path.startsWith(prefix)&&item.path!==workflow)||item.path.includes('..')||item.path.includes('\\')||paths.has(item.path)||! /^[a-f0-9]{40}$/.test(item.sha))throw Error('Invalid baseline path or digest');
  paths.add(item.path);
  const path=join(root,item.path);
  if(!(await lstat(path)).isFile())throw Error('Baseline file is not regular: '+item.path);
  const bytes=await readFile(path);
  const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  if(sha!==item.sha)throw Error('Stable baseline mismatch: '+item.path+'; obtain the verified source before generating');
 }
 if(!paths.has(prefix+'init.mjs')||!paths.has(workflow))throw Error('Incomplete baseline receipt');
 return {release:receipt.release,sourceCommit:receipt.source_commit,verifiedFiles:paths.size};
}
export async function launch(platform,options){
 const baseline=await verifyBaseline(platform);
 const module=await import(pathToFileURL(join(root,'starters',platform,'v0.1','init.mjs')).href);
 const result=await module.initialize(options);
 return {platform,baseline,...result};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args.length===1&&['--help','-h'].includes(args[0]))console.log(help());
 else{
  try{
   if(args.length<4)throw Error(help());
   const [platform,title,id,destination,...modules]=args;
   console.log(JSON.stringify(await launch(platform,{title,id,destination,modules}),null,2));
  }catch(e){console.error(e.message);process.exitCode=1;}
 }
}
