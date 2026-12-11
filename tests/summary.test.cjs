const {test}=require('node:test');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const modulePromise=import(pathToFileURL(path.resolve(__dirname,'../supabase/functions/ai-on/summary.ts')).href);
const work=[{id:'a',team_no:1,activity_type:'solve',problem:'Quán ít khách',chosen_solution:'Nhóm chọn hỏi người mua vì chưa biết nguyên nhân.',evaluation:{assumptions:'Nhóm đoán do giá.'},created_at:'2026-12-11T01:00:00Z'}];
function feedback(sources){return Object.fromEntries(['bat','nghi','hoc'].map(key=>[key,{status:'clear',comment:'Có lý do cụ thể.',evidence:[{submission_id:sources[0].id,quote:sources[0].after}],question:'Bạn muốn hỏi ai tiếp?'}]));}
function memoryDB(row){
 const state={row:{...row},writes:[]};
 return{state,from(){
   let patch={},filters=[];
   const query={update(value){patch=value;return this;},eq(key,value){filters.push([key,value]);return this;},select(){return this;},
     execute(){const match=filters.every(([k,v])=>state.row[k]===v);if(match){Object.assign(state.row,patch);state.writes.push({...patch});}return{data:match?{team_no:state.row.team_no}:null,error:null};},
     async maybeSingle(){return this.execute();},then(resolve,reject){return Promise.resolve(this.execute()).then(resolve,reject);}};
   return query;
 }};
}
test('only saved work counts; latest stage version is selected and team data cannot mix',async()=>{
 const m=await modulePromise;const sources=m.summarySources([...work,{...work[0],id:'draft',activity_type:'learn',chosen_solution:''},{...work[0],id:'other',team_no:2},{...work[0],id:'new',chosen_solution:'Câu trả lời mới.',created_at:'2026-12-11T02:00:00Z'}],1);
 assert.equal(sources.length,1);assert.equal(sources[0].id,'new');
 const first=await m.summaryHash(sources);assert.equal(first,await m.summaryHash(sources));assert.notEqual(first,await m.summaryHash([{...sources[0],after:'Sửa câu trả lời.'}]));
});
test('missing stages are forced to insufficient and evidence must be an exact student quotation from that stage',async()=>{
 const m=await modulePromise,sources=m.summarySources(work,1);const result=m.validateSummary(feedback(sources),sources);
 assert.equal(result.bat.status,'clear');assert.equal(result.nghi.status,'insufficient');assert.equal(result.hoc.status,'insufficient');
 const bad=feedback(sources);bad.bat.evidence[0].quote='Một câu AI tự bịa.';assert.throws(()=>m.validateSummary(bad,sources),/quotation/);
 const cross=feedback(sources);cross.bat.evidence[0].submission_id='other-team';assert.throws(()=>m.validateSummary(cross,sources),/quotation/);
});
test('worker atomically claims pending work and a cached result cannot create another AI call',async()=>{
 const m=await modulePromise,sources=m.summarySources(work,1),hash=await m.summaryHash(sources);
 const db=memoryDB({session_id:'s',team_no:1,source_hash:hash,status:'pending'});let calls=0;
 const fetcher=async()=>{calls++;return{ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(feedback(sources))}]}]})};};
 await m.generateTeamSummary(db,'s',1,hash,sources,'test-key','test-model',fetcher);assert.equal(db.state.row.status,'ready');assert.equal(db.state.row.summary.hoc.status,'insufficient');
 await m.generateTeamSummary(db,'s',1,hash,sources,'test-key','test-model',fetcher);assert.equal(calls,1);
});
test('an old AI response cannot overwrite a newer student revision',async()=>{
 const m=await modulePromise,sources=m.summarySources(work,1);const db=memoryDB({session_id:'s',team_no:1,source_hash:'old',status:'pending'});
 const fetcher=async()=>{db.state.row.source_hash='new';db.state.row.status='pending';return{ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(feedback(sources))}]}]})};};
 await m.generateTeamSummary(db,'s',1,'old',sources,'test-key','test-model',fetcher);assert.equal(db.state.row.source_hash,'new');assert.equal(db.state.row.status,'pending');assert.equal(db.state.row.summary,undefined);
});
test('bad AI response sets an explicit error and keeps previously valid feedback',async()=>{
 const m=await modulePromise,sources=m.summarySources(work,1),previous={bat:{comment:'Nhận xét trước'}};const db=memoryDB({session_id:'s',team_no:1,source_hash:'h',status:'pending',summary:previous});
 await m.generateTeamSummary(db,'s',1,'h',sources,'test-key','test-model',async()=>({ok:true,json:async()=>({output:[{content:[{type:'output_text',text:'not JSON'}]}]})}));
 assert.equal(db.state.row.status,'error');assert.deepEqual(db.state.row.summary,previous);
});
test('ready or recently queued snapshots do not enqueue; stale errors can retry through the atomic queue',async()=>{
 const m=await modulePromise,sources=m.summarySources(work,1),hash=await m.summaryHash(sources);let calls=0;
 const db={rpc:async()=>{calls++;return{data:[],error:null};}};
 for(const status of ['ready','pending','generating'])await m.queueTeamSummary(db,'s',1,work,{source_hash:hash,status,attempts:1,updated_at:new Date().toISOString()},()=>{},'k','m');
 assert.equal(calls,0);
 await m.queueTeamSummary(db,'s',1,work,{source_hash:hash,status:'error',attempts:1,updated_at:new Date(Date.now()-40000).toISOString()},()=>{},'k','m');assert.equal(calls,1);
 await m.queueTeamSummary(db,'s',1,work,{source_hash:hash,status:'error',attempts:3,updated_at:'2020-01-01'},()=>{},'k','m');assert.equal(calls,1);
});
