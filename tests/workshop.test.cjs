const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');

// Small DOM adapter: exercises actual application functions and API payloads,
// while keeping all requests local and avoiding real room usage or AI charges.
function app(storage=new Map(),options={}){
  const nodes=new Map(),all=[];
  function element(attrs={}){
    const node={id:attrs.id||'',value:attrs.value||'',className:attrs.class||'',dataset:{},style:{},innerHTML:'',textContent:'',disabled:false,listeners:{},
      addEventListener(type,fn){(this.listeners[type]??=[]).push(fn);},
      dispatchEvent(event){for(const fn of this.listeners[event.type]||[])fn(event);},
      scrollIntoView(){},focus(){},click(){},querySelectorAll(){return [];}};
    for(const [key,value]of Object.entries(attrs))if(key.startsWith('data-'))node.dataset[key.slice(5)]=value;
    node.classList={toggle(name,force){const set=new Set(node.className.split(/\s+/).filter(Boolean));const add=force??!set.has(name);if(add)set.add(name);else set.delete(name);node.className=[...set].join(' ');},add(name){this.toggle(name,true);},remove(name){this.toggle(name,false);},contains(name){return node.className.split(/\s+/).includes(name);}};
    return node;
  }
  for(const tag of html.matchAll(/<([\w-]+)\b([^>]*)>/g)){
    const attrs=Object.fromEntries([...tag[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
    const node=element(attrs);all.push(node);
    if(attrs.id){assert.ok(!nodes.has(attrs.id),'duplicate id '+attrs.id);nodes.set(attrs.id,node);}
  }
  nodes.get('wTeam').value='1';nodes.get('timerMin').value='15';
  const calls=[],items=[];
  const context=vm.createContext({console,URL,URLSearchParams,AbortController,Blob,Date,Map,JSON,Number,String,Event,
    setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},confirm:()=>true,
    navigator:{onLine:true},location:{origin:'http://localhost',pathname:'/',search:options.search||''},
    localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)},
    document:{body:element(),getElementById(id){assert.ok(nodes.has(id),'missing DOM id '+id);return nodes.get(id);},
      querySelectorAll(selector){if(selector.startsWith('.'))return all.filter(n=>n.classList.contains(selector.slice(1)));if(selector==='#progress .dot')return all.filter(n=>n.classList.contains('dot'));if(selector==='#progress .bar')return all.filter(n=>n.classList.contains('bar'));return [];},
      createElement(){return element();}},
    fetch:async(url,request)=>{
      const body=JSON.parse(request.body);calls.push(body);
      if(options.failList&&body.action==='list-submissions')throw Error('Lỗi làm mới thử nghiệm');
      if(options.failAsk&&body.action==='ask-ai')throw Error('Mất kết nối thử nghiệm');
      let data={ok:true};
      if(body.action==='get-workshop-state')data=options.timedState||{timed_mode:false,server_now:new Date().toISOString()};
      if(body.action==='submit-round')data={submission_id:'timed-sub',partial:body.partial};
      if(body.action==='load-script')data={blocks:[{title:'Marketing cũ',steps:'cũ',color:'#fff',time:''}]};
      if(body.action==='ask-ai'){
        const item={id:'submission-'+items.length,team_no:body.team,activity_type:body.activity_type,problem:body.problem,prompt:body.prompt,answer:'Gợi ý thử nghiệm',created_at:new Date(Date.now()+items.length*1000).toISOString()};items.push(item);
        data={submission_id:item.id,answer:item.answer};
      }
      if(body.action==='save-evaluation')Object.assign(items.find(x=>x.id===body.submission_id),{chosen_solution:body.chosen_solution,evaluation:body.evaluation});
      if(body.action==='list-submissions')data={items,teams:{1:items.length},session_status:'open'};
      if(body.action==='list-team-summaries')data={items:options.summaryRows||[]};
      return{ok:true,json:async()=>data};
    }});
  context.window=context;context.addEventListener=()=>{};
  const run=code=>vm.runInContext(code,context);
  run(fs.readFileSync(path.join(root,'workshop-content.js'),'utf8'));
  run(fs.readFileSync(path.join(root,'assessment-ui.js'),'utf8'));
  for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))run(script[1]);
  run(fs.readFileSync(path.join(root,'workshop-ui.js'),'utf8'));
  run(fs.readFileSync(path.join(root,'timed-rounds.js'),'utf8'));
  const fill=(id,value)=>{nodes.get(id).value=value;nodes.get(id).dispatchEvent(new Event('input'));};
  const change=(id,value)=>{fill(id,value);nodes.get(id).dispatchEvent(new Event('change'));};
  return{run,nodes,calls,items,storage,fill,change};
}
function start(a){a.change('wRoom','TEST01');a.run('wizNext()');a.fill('beforeThought','Nhóm đoán do giá, cần hỏi thêm.');}
async function finish(a,answer='Nhóm chọn hỏi về bữa sáng vì dễ kể.'){
  if(!a.nodes.get('beforeThought').value)a.fill('beforeThought','Nhóm chưa biết, cần tìm hiểu thêm.');await a.run('wizSend()');a.fill('wChosen',answer);await a.run('wizSave()');
}
test('beginner starts with shared scenario and prefilled question, not a blank form',async()=>{
 const a=app();start(a);assert.equal(a.run('W.step'),3);assert.match(a.nodes.get('wPrompt').value,/3 nguyên nhân/);
 assert.match(a.nodes.get('wProblem').value,/quán ăn/);assert.match(a.nodes.get('sharedScenario').textContent,/giảm giá/);
 await Promise.resolve();await Promise.resolve();assert.doesNotMatch(a.nodes.get('scriptBlocks').innerHTML,/Marketing cũ/);
 assert.equal(a.run('WORKSHOP.version'),'journey-v1');assert.ok(!a.nodes.has('beforeAI'));assert.ok(!a.nodes.has('twist'));
});
test('all three rounds complete using samples and one short answer, no extra required fields',async()=>{
 const a=app();start(a);await finish(a);assert.equal(a.run('W.step'),5);
 a.run('advanceRound()');assert.equal(a.run('W.activity'),'validate');assert.equal(a.run('W.step'),3);
 a.fill('roundNotes','Có bạn mang bánh từ nhà.');await finish(a,'Nhóm chọn hỏi thêm ba bạn vì muốn hiểu giờ nhận.');
 a.run('advanceRound()');assert.equal(a.run('W.activity'),'learn');a.fill('learnTopic','Nhu cầu khách hàng');a.run("useLearningPrompt('question')");await finish(a,'Chưa hiểu, muốn một ví dụ dễ hơn.');
 const asks=a.calls.filter(x=>x.action==='ask-ai');assert.deepEqual(asks.map(x=>x.activity_type),['solve','validate','learn']);
 assert.match(asks[1].prompt,/mang bánh từ nhà/);assert.match(asks[2].prompt,/một câu vận dụng đơn giản/);
 assert.equal(asks[0].problem,asks[1].problem);assert.match(asks[2].problem,/Nội dung muốn học/);assert.ok(asks.every(x=>x.prompt.length<=1800));
 assert.equal(a.calls.filter(x=>x.action==='save-evaluation').length,3);
 assert.equal(a.calls.filter(x=>x.action==='save-evaluation')[0].evaluation.verify,'');
});
test('thinking precedes AI and learning can use a subject outside the business scenario',async()=>{
 const a=app();start(a);a.fill('beforeThought','');await a.run('wizSend()');assert.equal(a.items.length,0);
 a.fill('beforeThought','Nhóm nghĩ do chờ lâu.');await finish(a);assert.equal(a.items[0].evaluation.assumptions,'Nhóm nghĩ do chờ lâu.');
 a.run('advanceRound()');await finish(a);a.run('advanceRound()');a.fill('learnTopic','Phương pháp ghi nhớ từ vựng');a.run("useLearningPrompt('example')");a.fill('beforeThought','Chưa rõ cách ôn để nhớ lâu.');await finish(a,'Nhóm sẽ thử ôn cách quãng bằng ví dụ 5 từ mới.');
 const last=a.calls.filter(x=>x.action==='ask-ai').at(-1);assert.match(last.problem,/ghi nhớ từ vựng/);assert.match(last.prompt,/ghi nhớ từ vựng/);assert.doesNotMatch(last.prompt,/Nhóm đã chọn ở lượt trước/);
 a.fill('screenRoom','TEST01');await a.run('loadSubmissions()');assert.match(a.nodes.get('submissions').innerHTML,/Làm chủ cách học/);assert.match(a.nodes.get('submissions').innerHTML,/Chưa rõ cách ôn/);
});
test('learning topic starts empty, follows the typed topic and blocks sending without one',async()=>{
 const a=app();start(a);await finish(a);a.run('advanceRound()');await finish(a);a.run('advanceRound()');
 assert.equal(a.nodes.get('learnTopic').value,'');
 a.fill('learnTopic','Mục tiêu SMART');assert.match(a.nodes.get('wPrompt').value,/Mục tiêu SMART/);assert.doesNotMatch(a.nodes.get('wPrompt').value,/Nhu cầu khách hàng/);
 a.fill('learnTopic','Cách ghi chú khi học');assert.match(a.nodes.get('wPrompt').value,/Cách ghi chú khi học/);assert.doesNotMatch(a.nodes.get('wPrompt').value,/Mục tiêu SMART/);
 a.fill('learnTopic','');a.fill('beforeThought','Chưa rõ cách ghi chú.');const calls=a.calls.length;await a.run('wizSend()');assert.equal(a.calls.length,calls);assert.match(a.nodes.get('studentMsg').textContent,/nội dung/);
});
test('learning helpers only change prompt; no hidden AI call or extra charge',async()=>{
 const a=app();start(a);await finish(a);a.run('advanceRound()');await finish(a);a.run('advanceRound()');a.fill('learnTopic','Nhu cầu khách hàng');
 const before=a.calls.length;for(const mode of ['simple','example','question'])a.run(`useLearningPrompt('${mode}')`);
 assert.equal(a.calls.length,before);assert.match(a.nodes.get('wPrompt').value,/Chưa đưa đáp án/);
 await finish(a);assert.equal(a.calls.filter(x=>x.action==='ask-ai').length,3);
 a.run("useLearningPrompt('simple')");await a.run('wizSend()');assert.equal(a.calls.filter(x=>x.action==='ask-ai').length,3);
});
test('can say not yet understood, optional question empty, cannot skip before saving',async()=>{
 const a=app();a.run("chooseRound('learn')");assert.equal(a.run('W.activity'),'solve');start(a);
 await a.run('wizSend()');await a.run('wizSave()');assert.equal(a.run('!!W.evaluated'),false);
 a.fill('wChosen','Chưa hiểu');await a.run('wizSave()');assert.equal(a.run('!!W.evaluated'),true);
 a.run('advanceRound()');await finish(a,'Chưa chọn được');assert.equal(a.run('!!W.evaluated'),true);
});
test('reload restores answer and current round without spending another request',async()=>{
 const a=app();start(a);await finish(a);a.run('advanceRound()');a.fill('roundNotes','Bạn ăn sáng ở nhà.');
 const b=app(a.storage);assert.equal(b.run('W.activity'),'validate');assert.equal(b.nodes.get('wRoom').value,'TEST01');assert.match(b.nodes.get('roundNotes').value,/ở nhà/);
 b.run("chooseRound('solve')");assert.equal(b.run('W.step'),5);assert.match(b.nodes.get('s4answer').textContent,/Gợi ý/);
 await b.run('wizSend()');assert.equal(b.items.length,0);
});
test('new beginner drafts isolate rooms and groups from each other and old program',()=>{
 const a=app();start(a);a.fill('wPrompt','Câu hỏi riêng về bữa sáng của nhóm một.');a.change('wTeam','2');assert.doesNotMatch(a.nodes.get('wPrompt').value,/riêng/);
 a.change('wTeam','1');assert.match(a.nodes.get('wPrompt').value,/riêng/);a.change('wRoom','OTHER1');assert.doesNotMatch(a.nodes.get('wPrompt').value,/riêng/);
 assert.ok([...a.storage.keys()].some(x=>x.startsWith('aion_journey_v1_')));
});
test('API failure keeps sample and releases form so facilitator can help',async()=>{
 const a=app(new Map(),{failAsk:true});start(a);await a.run('wizSend()');assert.equal(a.run('!!W.busy'),false);
 assert.equal(a.nodes.get('wRoom').disabled,false);assert.match(a.nodes.get('wPrompt').value,/3 nguyên nhân/);assert.match(a.nodes.get('studentMsg').textContent,/Mất kết nối/);
});
test('shared screen escapes answers and optional questions',async()=>{
 const a=app();start(a);await finish(a,'Nhóm chọn hỏi về ăn sáng.');a.fill('evVerify','<script>bad()</script>');await a.run('wizSave()');a.fill('screenRoom','TEST01');await a.run('loadSubmissions()');
 assert.match(a.nodes.get('submissions').innerHTML,/Bật tư duy kinh doanh/);assert.match(a.nodes.get('submissions').innerHTML,/&lt;script&gt;/);assert.doesNotMatch(a.nodes.get('submissions').innerHTML,/<script>bad/);
});
test('real screen loads live room data',async()=>{
 const a=app();a.fill('screenRoom','REAL01');await a.run('loadSubmissions()');
 assert.equal(a.calls.filter(x=>x.action==='list-submissions').length,1);
});
test('unchanged refresh leaves rendered DOM intact; changed data preserves nested open disclosures',async()=>{
 const a=app();start(a);await finish(a);a.fill('screenRoom','TEST01');await a.run('loadSubmissions()');
 const root=a.nodes.get('submissions');let html=root.innerHTML,writes=0;
 Object.defineProperty(root,'innerHTML',{get:()=>html,set:value=>{writes++;html=value;},configurable:true});
 root.querySelectorAll=()=>[{open:true,dataset:{disclosure:'team-1'}},{open:true,dataset:{disclosure:'submission-submission-0'}}];
 await a.run('loadSubmissions()');assert.equal(writes,0,'polling must not rebuild unchanged content');
 a.items[0].chosen_solution='Nội dung mới của nhóm';await a.run('loadSubmissions()');assert.equal(writes,1);
 assert.match(html,/data-disclosure="team-1" open/);assert.match(html,/data-disclosure="submission-submission-0" open/);
 root.querySelectorAll=()=>[{open:false,dataset:{disclosure:'team-1'}},{open:false,dataset:{disclosure:'submission-submission-0'}}];
 a.items[0].chosen_solution='Cập nhật tiếp theo';await a.run('loadSubmissions()');assert.doesNotMatch(html,/data-disclosure="team-1" open/);
});
test('temporary refresh error keeps the open content instead of replacing it',async()=>{
 const options={};const a=app(new Map(),options);start(a);await finish(a);a.fill('screenRoom','TEST01');await a.run('loadSubmissions()');
 const before=a.nodes.get('submissions').innerHTML;options.failList=true;await a.run('loadSubmissions()');
 assert.equal(a.nodes.get('submissions').innerHTML,before);assert.match(a.nodes.get('screenMsg').textContent,/Giữ nguyên nội dung/);
});
test('server feedback renders pending and missing stages without inventing results and escapes evidence',async()=>{
 const options={summaryRows:[{team_no:1,source_count:1,status:'generating',summary:null}]};const a=app(new Map(),options);a.fill('screenRoom','TEST01');a.run("teacherPin='TESTPIN'");
 await a.run("loadTeamSummary('TEST01',false)");assert.match(a.nodes.get('assessmentStatus').textContent,/đang cập nhật/);assert.match(a.nodes.get('assessmentTable').innerHTML,/1\/3 chặng/);
 options.summaryRows[0]={team_no:1,source_count:1,status:'ready',summary:{bat:{status:'clear',comment:'Đã hỏi trải nghiệm.',evidence:[{quote:'<script>bad()</script>'}],question:'Vì sao?'},nghi:{status:'insufficient',comment:'Chưa lưu bài.',evidence:[],question:''},hoc:{status:'insufficient',comment:'Chưa lưu bài.',evidence:[],question:''}}};
 await a.run("loadTeamSummary('TEST01',false)");assert.match(a.nodes.get('assessmentTable').innerHTML,/Chưa đủ dữ liệu/);assert.match(a.nodes.get('assessmentTable').innerHTML,/&lt;script&gt;/);assert.doesNotMatch(a.nodes.get('assessmentTable').innerHTML,/<script>bad/);
});

function timedFixture(){return {timed_mode:true,status:'open',active_activity:'solve',server_now:new Date().toISOString(),rounds:[{activity:'solve',status:'open',ends_at:new Date(Date.now()+600000).toISOString()}],receipts:[]};}
test('timed room waits for host and does not spend AI before a round opens',async()=>{
 const state=timedFixture();state.active_activity=null;state.rounds=[];const a=app(new Map(),{timedState:state});start(a);await a.run('syncTimedRound()');await new Promise(setImmediate);await a.run('wizSend()');assert.equal(a.items.length,0);assert.match(a.nodes.get('roundClock').textContent,/Chờ/);
});
test('timed final submission uses a receipt, stays on practice and waits for host',async()=>{
 const a=app(new Map(),{timedState:timedFixture()});start(a);await new Promise(setImmediate);await a.run('syncTimedRound()');await finish(a);assert.equal(a.calls.filter(x=>x.action==='submit-round').length,1);assert.equal(a.calls.filter(x=>x.action==='save-evaluation').length,0);a.run('advanceRound()');assert.equal(a.run('W.activity'),'solve');assert.equal(a.run('W.evaluated'),true);
});
test('deadline submits existing thoughts once and explicitly marks unfinished work',async()=>{
 const a=app(new Map(),{timedState:timedFixture()});start(a);await new Promise(setImmediate);await a.run('syncTimedRound()');a.run("timedState.rounds[0].ends_at=new Date(Date.now()-1000).toISOString();paintTimedRound();paintTimedRound()");await new Promise(setImmediate);const saves=a.calls.filter(x=>x.action==='submit-round');assert.equal(saves.length,1);assert.equal(saves[0].partial,true);assert.match(saves[0].before,/giá/);assert.equal(a.nodes.get('btnSend').disabled,true);
});

test('stage 4 practice entry collapses journey and opens the BAT workspace',()=>{
 const a=app();a.fill('wRoom','TEST01');a.nodes.get('introJourney').open=true;a.run('showPlayStage(3)');assert.match(a.nodes.get('playContent').innerHTML,/enterPractice/);a.run("enterPractice('solve')");assert.equal(a.nodes.get('introJourney').open,false);assert.equal(a.run('W.activity'),'solve');assert.equal(a.run('W.step'),3);assert.ok(a.nodes.get('guide').classList.contains('active'));
});

test('AI summaries require the facilitator PIN and show a hint only to the facilitator',async()=>{
 const options={summaryRows:[
  {team_no:1,source_count:3,status:'ready',summary:{bat:{status:'clear',comment:'a',evidence:[],question:'q'},nghi:{status:'clear',comment:'b',evidence:[],question:'q'},hoc:{status:'clear',comment:'c',evidence:[],question:'q'}}},
  {team_no:2,source_count:3,status:'ready',summary:{bat:{status:'clear',comment:'a',evidence:[],question:'q'},nghi:{status:'follow_up',comment:'b',evidence:[],question:'q'},hoc:{status:'clear',comment:'c',evidence:[],question:'q'}}}
 ]};
 const a=app(new Map(),options);a.fill('screenRoom','TEST01');a.run("teacherPin='TESTPIN'");
 await a.run("loadTeamSummary('TEST01',false)");
 assert.match(a.nodes.get('judgeRank').innerHTML,/Nhóm 1 rõ nhất/);
 assert.equal(a.calls.filter(x=>x.action==='list-team-summaries').length,1);
 a.run("teacherPin=''");await a.run("loadTeamSummary('TEST01',false)");
 assert.match(a.nodes.get('assessmentStatus').textContent,/Nhập mã điều phối/);
 assert.equal(a.calls.filter(x=>x.action==='list-team-summaries').length,1);
});
