import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,readdir,rm,mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {initialize} from '../init.mjs';
const fixture=async fn=>{const dir=await mkdtemp(join(tmpdir(),'eden-godot-'));try{await fn(dir)}finally{await rm(dir,{recursive:true,force:true})}};
const opts=dir=>({title:'Puzzles & Play',id:'puzzles-play',destination:join(dir,'new')});
const load=(dir,path)=>readFile(join(dir,path),'utf8');
test('minimal independent project identity and file integrity',()=>fixture(async dir=>{
 const o=opts(dir);const result=await initialize(o);assert.equal(result.files,19);assert.equal(result.expectedCases,48);
 const config=await load(o.destination,'project.godot');assert.match(config,/config\/name="Puzzles & Play"/);assert.match(config,/config\/custom_user_dir_name="eden-project-puzzles-play"/);
 assert.match(await load(o.destination,'scenes/main.tscn'),/text = "Puzzles & Play"/);
 const manifest=JSON.parse(await load(o.destination,'eden-project.json'));
 assert.equal(manifest.files.length,18);assert.equal(manifest.expectedCases,48);
 for(const f of manifest.files)assert.equal(createHash('sha256').update(await readFile(join(o.destination,f.path))).digest('hex'),f.sha256);
 assert.ok(manifest.files.every(f=>!/proving|local_audio|audio_test|init\.mjs/.test(f.path)));
}));
test('audio selection adds only module and its test',()=>fixture(async dir=>{
 const o=opts(dir);const result=await initialize({...o,modules:['audio']});assert.equal(result.files,21);assert.equal(result.expectedCases,62);
 const manifest=JSON.parse(await load(o.destination,'eden-project.json'));
 assert.ok(manifest.modules.includes('audio'));assert.ok(manifest.files.some(f=>f.path==='systems/local_audio.gd'));assert.ok(manifest.files.some(f=>f.path==='tests/audio_test.gd'));assert.ok(!manifest.files.some(f=>f.path.includes('proving')));
 assert.deepEqual(await readFile(join(o.destination,'systems/local_audio.gd')),await readFile(new URL('../systems/local_audio.gd',import.meta.url)));
}));
test('invalid inputs leave destination absent',()=>fixture(async dir=>{
 for(const patch of [{id:'../escape'},{id:'con'},{id:'eden-starter-demo'},{id:'UPPER'},{title:'Bad"Name'},{title:'Bad\nName'},{modules:['audio','audio']},{modules:['unknown']}])await assert.rejects(initialize({...opts(dir),...patch}));
 assert.deepEqual(await readdir(dir),[]);
}));
test('existing destination never overwritten',()=>fixture(async dir=>{
 const o=opts(dir);await mkdir(o.destination);await writeFile(join(o.destination,'sentinel'),'keep');await assert.rejects(initialize(o));assert.equal(await load(o.destination,'sentinel'),'keep');assert.deepEqual(await readdir(o.destination),['sentinel']);
}));
test('actual CLI execution',()=>fixture(async dir=>{
 const o=opts(dir);const child=spawnSync(process.execPath,[fileURLToPath(new URL('../init.mjs',import.meta.url)),o.title,o.id,o.destination,'audio'],{encoding:'utf8'});
 assert.equal(child.status,0,child.stderr);assert.equal(JSON.parse(child.stdout).expectedCases,62);
}));
