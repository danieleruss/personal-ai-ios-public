const test=require('node:test');const assert=require('node:assert/strict');
const {createNativeRecognition}=require('../native/voice-session.cjs');
const tick=()=>new Promise(resolve=>setImmediate(resolve));

test('hands-free native dictation preserves text across speech recognition segments',async()=>{
 const starts=[],transcripts=[];let ended=0;
 const voice=createNativeRecognition({startListening:async args=>{starts.push(args);return {started:true};},stopListening:async()=>{}});
 const recognition=new voice.NativeRecognition();recognition.continuous=true;recognition.onresult=e=>transcripts.push(e.results[0][0].transcript);recognition.onend=()=>ended++;recognition.start();await tick();
 voice.handleEvent({session:starts[0].session,type:'result',text:'Domani devo'});voice.handleEvent({session:starts[0].session,type:'end'});await tick();
 voice.handleEvent({session:starts[1].session,type:'result',text:'andare dal medico'});recognition.stop();voice.handleEvent({session:starts[1].session,type:'end'});
 assert.equal(transcripts.at(-1),'Domani devo andare dal medico');assert.equal(ended,1);assert.equal(starts.length,2);
});

test('a native microphone permission error ends once and does not restart the recorder',async()=>{
 let starts=0,ended=0,code;
 const voice=createNativeRecognition({startListening:async()=>{starts++;throw Object.assign(Error('Denied'),{code:'PERMISSION_DENIED'});},stopListening:async()=>{}});
 const recognition=new voice.NativeRecognition();recognition.continuous=true;recognition.onerror=e=>code=e.error;recognition.onend=()=>ended++;recognition.start();await tick();
 assert.equal(starts,1);assert.equal(ended,1);assert.equal(code,'not-allowed');
});

test('aborting native recording ignores stale transcripts and never submits the message',async()=>{
 let session,results=0,ended=0;
 const voice=createNativeRecognition({startListening:async args=>{session=args.session;return {started:true};},stopListening:async()=>{}});
 const recognition=new voice.NativeRecognition();recognition.onresult=()=>results++;recognition.onend=()=>ended++;recognition.start();await tick();voice.abortActive();voice.handleEvent({session,type:'result',text:'Testo tardivo'});voice.handleEvent({session,type:'end'});
 assert.equal(results,0);assert.equal(ended,0);
});
