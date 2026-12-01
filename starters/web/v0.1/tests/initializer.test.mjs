import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {initialize} from '../init.mjs';
// Nested Node test runners inherit NODE_TEST_CONTEXT; isolate the child runner.
const childEnv={...process.env};delete childEnv.NODE_TEST_CONTEXT;
async function fixture(t){const dir=await mkdtemp(join(tmpdir(),'eden-init-'));t.after(()=>rm(dir,{recursive:true,force:true}));return dir;}
test('minimal project generated independently with verified fingerprints',async t=>{const dir=await fixture(t),dest=join(dir,'new');await initialize({title:'New & <game>',id:'new-game',destination:dest});const m=JSON.parse(await readFile(join(dest,'eden-project.json'),'utf8'));assert.deepEqual(m.modules,['storage','settings','lifecycle']);assert.deepEqual((await readdir(join(dest,'src'))).sort(),['lifecycle.mjs','main.mjs','settings.mjs','storage.mjs']);assert.match(await readFile(join(dest,'index.html'),'utf8'),/New &amp; &lt;game&gt;/);assert.match(await readFile(join(dest,'src/main.mjs'),'utf8'),/eden\.project\.new-game\.progress/);for(const f of m.files)assert.equal(createHash('sha256').update(await readFile(join(dest,f.path))).digest('hex'),f.sha256);const r=spawnSync(process.execPath,['--test','tests/foundation.test.mjs'],{cwd:dest,encoding:'utf8',env:childEnv});assert.equal(r.status,0,r.stdout+r.stderr);assert.match(r.stdout,/# pass 7\b/);});
test('full selection copies exact optional modules and runs independent tests',async t=>{const dir=await fixture(t),dest=join(dir,'full');await initialize({title:'Full',id:'full',destination:dest,modules:['audio','input','viewport','save-transfer']});const tests=(await readdir(join(dest,'tests'))).map(x=>'tests/'+x);assert.equal(tests.length,5);const r=spawnSync(process.execPath,['--test',...tests],{cwd:dest,encoding:'utf8',env:childEnv});assert.equal(r.status,0,r.stdout+r.stderr);assert.match(r.stdout,/# pass 36/);assert.ok(!(await readdir(dest)).includes('proving'));});
test('existing destination never overwritten',async t=>{const dir=await fixture(t),dest=join(dir,'existing');await mkdir(dest);await writeFile(join(dest,'keep'),'original');await assert.rejects(initialize({title:'New',id:'new',destination:dest}));assert.equal(await readFile(join(dest,'keep'),'utf8'),'original');assert.deepEqual(await readdir(dest),['keep']);});
test('bad identities and selections rejected before writes',async t=>{const dir=await fixture(t);for(const extra of [{id:'../bad'},{modules:['../bad']},{modules:['audio','audio']},{title:'bad\nname'}])await assert.rejects(initialize({title:'New',id:'new',destination:join(dir,'new'),...extra}));assert.deepEqual(await readdir(dir),[]);});
