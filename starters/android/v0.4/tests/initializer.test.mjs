import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,readdir,rm,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {initialize} from '../init.mjs';
const fixture=async fn=>{const dir=await mkdtemp(join(tmpdir(),'eden-android-'));try{await fn(dir)}finally{await rm(dir,{recursive:true,force:true})}};
const load=(dir,path)=>readFile(join(dir,path),'utf8');
const options=(dir,modules=[])=>({title:'Puzzles & Play',id:'org.example.puzzles',destination:join(dir,'new'),modules});
test('minimal generator has independent identity and excludes audio',()=>fixture(async dir=>{
 const opt=options(dir);await initialize(opt);const out=opt.destination;
 const gradle=await load(out,'app/build.gradle.kts');assert.doesNotMatch(gradle,/kotlin\("android"\)/);assert.match(gradle,/buildToolsVersion = "36\.0\.0"/);const rootGradle=await load(out,'build.gradle.kts');assert.doesNotMatch(rootGradle,/kotlin\("android"\)/);assert.match(rootGradle,/9\.5\.3/);assert.match(rootGradle,/2\.5\.0/);assert.match(gradle,/applicationId = "org.example.puzzles"/);assert.match(gradle,/namespace = "org.example.puzzles"/);
 assert.match(await load(out,'app/src/main/res/values/strings.xml'),/Puzzles &amp; Play/);
 assert.match(await load(out,'app/src/main/kotlin/org/example/puzzles/MainActivity.kt'),/import org.example.puzzles.core.\*/);
 assert.match(await load(out,'scripts/cold_restart.py'),/org.example.puzzles.debug/);
 const manifest=JSON.parse(await load(out,'eden-project.json'));assert.equal(manifest.starter,'eden-android/0.4');assert.equal(manifest.expected.core,17);assert.equal(manifest.expected.instrumentation,9);
 assert.ok(manifest.files.every(x=>!/AudioController|LocalAudioFactory|NativePlaybackTest|\.wav$/.test(x.path)));
 for(const f of manifest.files){assert.equal(createHash('sha256').update(await readFile(join(out,f.path))).digest('hex'),f.sha256);}
}));
test('full generator preserves test fixture bytes and includes audio',()=>fixture(async dir=>{
 const opt=options(dir,['audio']);await initialize(opt);
 const manifest=JSON.parse(await load(opt.destination,'eden-project.json'));assert.equal(manifest.starter,'eden-android/0.4');assert.equal(manifest.expected.core,25);assert.equal(manifest.expected.instrumentation,12);
 const tone='app/src/androidTest/res/raw/starter_test_tone.wav';
 assert.deepEqual(await readFile(join(opt.destination,tone)),await readFile(new URL('../'+tone,import.meta.url)));
 assert.match(await load(opt.destination,'core/src/main/kotlin/org/example/puzzles/core/AudioController.kt'),/package org.example.puzzles.core/);
 assert.ok(!manifest.files.some(f=>f.path.startsWith('app/src/main/res/raw/')));
}));
test('reject invalid inputs before directory creation',()=>fixture(async dir=>{
 for(const patch of [{id:'org.example.class'},{id:'org.edenstarter.demo'},{id:'org.example.demo.debug'},{id:'../bad'},{title:'Bad\nName'},{title:'@string/test'},{modules:['unknown']},{modules:['audio','audio']}])await assert.rejects(initialize({...options(dir),...patch}));
 assert.deepEqual(await readdir(dir),[]);
}));
test('exclusive destination protects existing directory',()=>fixture(async dir=>{
 const opt=options(dir);await mkdir(opt.destination);await assert.rejects(initialize(opt));assert.deepEqual(await readdir(opt.destination),[]);
}));
test('actual command line generation succeeds',()=>fixture(async dir=>{
 const opt=options(dir);const child=spawnSync(process.execPath,[fileURLToPath(new URL('../init.mjs',import.meta.url)),opt.title,opt.id,opt.destination,'audio'],{encoding:'utf8'});
 assert.equal(child.status,0,child.stderr);assert.equal(JSON.parse(child.stdout).applicationId,opt.id);
}));

test('both generated variants preserve authenticated wrapper and executable launcher',()=>fixture(async dir=>{for(const modules of [[],['audio']]){const opt={...options(dir,modules),destination:join(dir,modules.length?'full':'minimal')};await initialize(opt);for(const path of ['GRADLE-LICENSE.txt','gradlew','gradlew.bat','gradle/wrapper/gradle-wrapper.jar','gradle/wrapper/gradle-wrapper.properties'])assert.deepEqual(await readFile(join(opt.destination,path)),await readFile(new URL('../'+path,import.meta.url)));assert.equal(createHash('sha256').update(await readFile(join(opt.destination,'gradle/wrapper/gradle-wrapper.jar'))).digest('hex'),'621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8');assert.match(await load(opt.destination,'gradle/wrapper/gradle-wrapper.properties'),/distributionSha256Sum=b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b/);if(process.platform!=='win32'){const {stat}=await import('node:fs/promises');assert.equal((await stat(join(opt.destination,'gradlew'))).mode&0o777,0o755);}}}));
