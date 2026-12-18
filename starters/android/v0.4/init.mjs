// Local-only Android project generator. Node 22; no network, git or signing.
import {mkdir,readFile,writeFile,lstat,chmod} from 'node:fs/promises';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=dirname(fileURLToPath(import.meta.url));
const sourceFiles=[
  "GRADLE-LICENSE.txt", "gradlew", "gradlew.bat", "gradle/wrapper/gradle-wrapper.jar", "gradle/wrapper/gradle-wrapper.properties",
  ".gitignore",
  "app/build.gradle.kts",
  "app/src/androidTest/kotlin/org/edenstarter/demo/AtomicRecordTest.kt",
  "app/src/androidTest/kotlin/org/edenstarter/demo/LocalAudioFactoryTest.kt",
  "app/src/androidTest/kotlin/org/edenstarter/demo/NativePlaybackTest.kt",
  "app/src/androidTest/kotlin/org/edenstarter/demo/ResponsiveContentTest.kt",
  "app/src/androidTest/kotlin/org/edenstarter/demo/StarterTest.kt",
  "app/src/androidTest/res/raw/starter_test_tone.wav",
  "app/src/main/AndroidManifest.xml",
  "app/src/main/kotlin/org/edenstarter/demo/AtomicRecordBackend.kt",
  "app/src/main/kotlin/org/edenstarter/demo/LocalAudioFactory.kt",
  "app/src/main/kotlin/org/edenstarter/demo/MainActivity.kt",
  "app/src/main/kotlin/org/edenstarter/demo/ResponsiveContent.kt",
  "app/src/main/res/values/strings.xml",
  "build.gradle.kts",
  "core/build.gradle.kts",
  "core/src/main/kotlin/org/edenstarter/core/AudioController.kt",
  "core/src/main/kotlin/org/edenstarter/core/Counter.kt",
  "core/src/main/kotlin/org/edenstarter/core/ForegroundGate.kt",
  "core/src/main/kotlin/org/edenstarter/core/LocalStore.kt",
  "core/src/main/kotlin/org/edenstarter/core/Preferences.kt",
  "core/src/test/kotlin/org/edenstarter/core/AudioControllerTest.kt",
  "core/src/test/kotlin/org/edenstarter/core/CounterTest.kt",
  "core/src/test/kotlin/org/edenstarter/core/ForegroundGateTest.kt",
  "core/src/test/kotlin/org/edenstarter/core/LocalStoreTest.kt",
  "core/src/test/kotlin/org/edenstarter/core/PreferencesTest.kt",
  "gradle.properties",
  "scripts/cold_restart.py",
  "scripts/verify_tests.py",
  "settings.gradle.kts"
];
const audioFiles=new Set(["app/src/androidTest/kotlin/org/edenstarter/demo/LocalAudioFactoryTest.kt","app/src/androidTest/kotlin/org/edenstarter/demo/NativePlaybackTest.kt","app/src/androidTest/res/raw/starter_test_tone.wav","app/src/main/kotlin/org/edenstarter/demo/LocalAudioFactory.kt","core/src/main/kotlin/org/edenstarter/core/AudioController.kt","core/src/test/kotlin/org/edenstarter/core/AudioControllerTest.kt"]);
const reserved=new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null as fun in is object typealias typeof val var when by constructor delegate dynamic field file get init param property receiver set setparam where actual annotation companion crossinline data expect external infix inline inner internal lateinit noinline open operator out override reified sealed suspend tailrec vararg value record yield module exports opens requires transitive uses provides with to'.split(' '));
function validate(title,id,destination,modules){
 if(typeof title!=='string'||title!==title.trim()||!title||title.length>80||!/^[\p{L}\p{N} .,!&()+-]+$/u.test(title))throw Error('Title must be 1–80 letters, numbers or simple punctuation, with no surrounding whitespace');
 if(typeof id!=='string'||id.length>120||!/^([a-z][a-z0-9_]*\.){2,}[a-z][a-z0-9_]*$/.test(id)||id.split('.').some(p=>reserved.has(p))||id.startsWith('org.edenstarter.')||id.startsWith('android.')||id.startsWith('java.')||id.startsWith('kotlin.')||id.endsWith('.debug')||id.endsWith('.test')||id.endsWith('.core'))throw Error('Use a unique lowercase reverse-domain package with at least three segments, excluding reserved names and suffixes');
 if(typeof destination!=='string'||!destination.trim())throw Error('Destination required');
 if(!Array.isArray(modules)||modules.some(x=>x!=='audio')||new Set(modules).size!==modules.length)throw Error('Only optional module audio is supported');
}
export async function initialize({title,id,destination,modules=[]}){
 validate(title,id,destination,modules);
 const out=resolve(destination),withAudio=modules.includes('audio'),payload=new Map();
 const appPath=id.replaceAll('.','/'),corePath=appPath+'/core';
 for(const path of sourceFiles){
  if(!withAudio&&audioFiles.has(path))continue;
  const source=join(root,path);
  if(!(await lstat(source)).isFile())throw Error('Expected regular source file: '+path);
  let bytes=await readFile(source);
  const target=path.replaceAll('org/edenstarter/demo',appPath).replaceAll('org/edenstarter/core',corePath);
  if(!/\.(wav|jar)$/.test(path) && !['GRADLE-LICENSE.txt','gradlew','gradlew.bat','gradle/wrapper/gradle-wrapper.properties'].includes(path)){
   let content=bytes.toString('utf8').replaceAll('org.edenstarter.demo',()=>id).replaceAll('org.edenstarter.core',()=>id+'.core');
   if(path==='settings.gradle.kts')content=content.replace('EdenAndroidStarter',()=>id.split('.').at(-1));
   if(path==='app/src/main/res/values/strings.xml')content=content.replace('Eden Starter Demo',()=>title.replaceAll('&','&amp;'));
   bytes=Buffer.from(content);
  }
  if(payload.has(target))throw Error('Generated path collision');
  payload.set(target,bytes);
 }
 const selected=['storage','preferences','lifecycle','responsive',...(withAudio?['audio']:[])];
 const coreTests=withAudio?25:17,nativeTests=withAudio?12:9;
 payload.set('README.md',Buffer.from('# '+title+'\n\nExperimental, unpromoted Android foundation (AGP 9.5.3 / Kotlin 2.5.0 exceeds the documented Kotlin full-support ceiling); use JDK 17, the bundled Gradle 9.9.4 wrapper, Android SDK 36. Run ./gradlew :core:test :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug. Verify core reports with python scripts/verify_tests.py core/build/test-results/test '+coreTests+'. On a dedicated disposable emulator only, run ./gradlew :app:connectedDebugAndroidTest and verify reports with python scripts/verify_tests.py app/build/outputs/androidTest-results/connected/debug '+nativeTests+'. The tests intentionally reset demo records. Do not run against an install containing valued data. Cold restart script clears the debug package; requires explicit EDEN_DISPOSABLE_CI=1 and ANDROID_SERIAL emulator serial, installed debug APK. On Windows use gradlew.bat instead of ./gradlew; no production signer, no accounts, no runtime network permissions or imported creative assets. Optional audio is not wired into the demo. Replace demo with product design and establish release acceptance.\n'));
 payload.set('PROJECT_HANDOFF.md',Buffer.from('# Project handoff\n\nProduct: '+title+'\nApplication ID: '+id+'\nDebug ID: '+id+'.debug\nStarter: eden-android/0.4\nModules: '+selected.join(', ')+'\nStatus: generated, not independently accepted. Record the exact hub source commit used. Choose original icon, artwork, product data policy and signing identity before release.\n'));
 const manifest={schema:1,starter:'eden-android/0.4',title,applicationId:id,debugApplicationId:id+'.debug',modules:selected,assets:[],testFixtures:withAudio?['synthetic WAV in instrumentation APK only']:[],expected:{core:coreTests,instrumentation:nativeTests,coldRestart:1},files:[...payload].map(([path,bytes])=>({path,sha256:createHash('sha256').update(bytes).digest('hex')}))};
 payload.set('eden-project.json',Buffer.from(JSON.stringify(manifest,null,2)+'\n'));
 await mkdir(out);
 try{for(const [path,bytes] of payload){const target=join(out,path);await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes,{flag:'wx',mode:path==='gradlew'?0o755:0o644});if(path==='gradlew'&&process.platform!=='win32')await chmod(target,0o755);}}
 catch(e){throw Error('Generation incomplete; inspect newly created directory '+out,{cause:e});}
 return {destination:out,applicationId:id,modules:selected,files:payload.size,expected:manifest.expected};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [title,id,destination,...modules]=process.argv.slice(2);
 try{console.log(JSON.stringify(await initialize({title,id,destination,modules}),null,2));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
