import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,mkdir,rm,readdir,cp} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {launch,verifyBaseline} from '../eden-init.mjs';
const fixture=async fn=>{const dir=await mkdtemp(join(tmpdir(),'eden-launch-'));try{await fn(dir)}finally{await rm(dir,{recursive:true,force:true})}};
const cli=fileURLToPath(new URL('../eden-init.mjs',import.meta.url));
const root=dirname(cli);
const manifest=async dir=>JSON.parse(await readFile(join(dir,'eden-project.json'),'utf8'));
test('all three pinned baseline scopes match',async()=>{
 for(const [p,n] of [['web',25],['android',35],['godot',27]])assert.equal((await verifyBaseline(p)).verifiedFiles,n);
});
test('web route delegates optional modules',()=>fixture(async dir=>{
 const destination=join(dir,'web');const r=await launch('web',{title:'Web & Play',id:'web-play',destination,modules:['viewport','audio']});
 assert.equal(r.baseline.release,'eden-web-starter/1.0');assert.equal((await manifest(destination)).id,'web-play');assert.ok(r.modules.includes('viewport')&&r.modules.includes('audio'));
}));
test('android route preserves package and debug identity',()=>fixture(async dir=>{
 const destination=join(dir,'android');const r=await launch('android',{title:'Android App',id:'org.edenqa.launcher',destination,modules:['audio']});
 const m=await manifest(destination);assert.equal(m.debugApplicationId,'org.edenqa.launcher.debug');assert.equal(r.files,33);assert.ok(m.modules.includes('audio'));
}));
test('godot route preserves user directory and minimal selection',()=>fixture(async dir=>{
 const destination=join(dir,'godot');const r=await launch('godot',{title:'Godot Game',id:'godot-game',destination});
 assert.equal((await manifest(destination)).userDirectory,'eden-project-godot-game');assert.equal(r.files,19);assert.ok(!r.modules.includes('audio'));
}));
test('unknown platforms and invalid options do not create destinations',()=>fixture(async dir=>{
 const destination=join(dir,'new');const options={title:'App',id:'my-app',destination};
 await assert.rejects(launch('constructor',options));await assert.rejects(launch('android',options));await assert.rejects(launch('godot',{...options,modules:['viewport']}));await assert.rejects(launch('web',{...options,modules:['audio','audio']}));assert.deepEqual(await readdir(dir),[]);
}));
test('existing destination is untouched',()=>fixture(async dir=>{
 const destination=join(dir,'existing');await mkdir(destination);await writeFile(join(destination,'sentinel'),'keep');
 await assert.rejects(launch('web',{title:'Game',id:'my-game',destination}));assert.deepEqual(await readdir(destination),['sentinel']);assert.equal(await readFile(join(destination,'sentinel'),'utf8'),'keep');
}));
test('actual CLI help, routing and failure exit',()=>fixture(async dir=>{
 const run=args=>spawnSync(process.execPath,[cli,...args],{cwd:dir,encoding:'utf8'});
 const help=run(['--help']);assert.equal(help.status,0);assert.match(help.stdout,/web\|android\|godot/);
 const good=run(['godot','Audio Game','audio-game','relative','audio']);assert.equal(good.status,0,good.stderr);assert.equal(JSON.parse(good.stdout).files,21);assert.equal((await manifest(join(dir,'relative'))).id,'audio-game');
 const bad=run(['unsupported','Game','my-game','bad']);assert.equal(bad.status,1);assert.deepEqual(await readdir(dir),['relative']);
}));
test('modified baseline refuses generation before destination creation',()=>fixture(async dir=>{
 const copied=join(dir,'hub');await mkdir(copied);
 await cp(cli,join(copied,'eden-init.mjs'));
 await mkdir(join(copied,'starters'));await cp(join(root,'starters/web'),join(copied,'starters/web'),{recursive:true});
 await cp(join(root,'starters/web-v1.0.json'),join(copied,'starters/web-v1.0.json'));
 await mkdir(join(copied,'.github/workflows'),{recursive:true});await cp(join(root,'.github/workflows/eden-web-starter.yml'),join(copied,'.github/workflows/eden-web-starter.yml'));
 await writeFile(join(copied,'starters/web/v0.1/init.mjs'),'throw Error("must not execute")');
 const destination=join(dir,'new');
 const child=spawnSync(process.execPath,[join(copied,'eden-init.mjs'),'web','Game','my-game',destination],{encoding:'utf8'});
 assert.equal(child.status,1);assert.match(child.stderr,/Stable baseline mismatch/);assert.deepEqual(await readdir(dir),['hub']);
}));
