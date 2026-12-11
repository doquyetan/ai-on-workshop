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
    const node={value:attrs.value||'',className:attrs.class||'',dataset:{},style:{},innerHTML:'',textContent:'',disabled:false,listeners:{},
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
    document:{getElementById(id){assert.ok(nodes.has(id),'missing DOM id '+id);return nodes.get(id);},
      querySelectorAll(selector){if(selector.startsWith('.'))return all.filter(n=>n.classList.contains(selector.slice(1)));if(selector==='#progress .dot')return all.filter(n=>n.classList.contains('dot'));if(selector==='#progress .bar')return all.filter(n=>n.classList.contains('bar'));return [];},
      createElement(){return element();}},
    fetch:async(url,request)=>{
      const body=JSON.parse(request.body);calls.push(body);
      if(options.failAsk&&body.action==='ask-ai')throw Error('Mất kết nối thử nghiệm');
      let data={ok:true};
      if(body.action==='load-script')data={blocks:[{title:'Marketing cũ',steps:'cũ',color:'#fff',time:''}]};
      if(body.action==='ask-ai'){
        const item={id:'submission-'+items.length,team_no:body.team,activity_type:body.activity_type,problem:body.problem,prompt:body.prompt,answer:'Gợi ý thử nghiệm',created_at:new Date(Date.now()+items.length*1000).toISOString()};items.push(item);
        data={submission_id:item.id,answer:item.answer};
      }
      if(body.action==='save-evaluation')Object.assign(items.find(x=>x.id===body.submission_id),{chosen_solution:body.chosen_solution,evaluation:body.evaluation});
      if(body.action==='list-submissions')data={items,teams:{1:items.length},session_status:'open'};
      return{ok:true,json:async()=>data};
    }});
  context.window=context;context.addEventListener=()=>{};
  const run=code=>vm.runInContext(code,context);
  run(fs.readFileSync(path.join(root,'workshop-content.js'),'utf8'));
  for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))run(script[1]);
  run(fs.readFileSync(path.join(root,'workshop-ui.js'),'utf8'));
  const fill=(id,value)=>{nodes.get(id).value=value;nodes.get(id).dispatchEvent(new Event('input'));};
  const change=(id,value)=>{fill(id,value);nodes.get(id).dispatchEvent(new Event('change'));};
  return{run,nodes,calls,items,storage,fill,change};
}
function start(a){
  a.change('wRoom','TEST01');a.fill('beforeAI','Chọn thử bữa sáng vì từng chờ quá lâu.');
  a.fill('wProblem','Sinh viên thường chờ mua bữa sáng quá lâu.');a.fill('wUserDesc','Sinh viên có tiết sáng. Ngân sách giả lập 1 triệu, 7 ngày.');a.fill('roundNotes','Hai bạn đã từng bỏ bữa; chưa biết mức độ phổ biến.');a.run('useRoundPrompt()');
}
async function finish(a){
  await a.run('wizSend()');
  a.fill('wChosen','Trước chọn bán ngay; sau chọn phỏng vấn trước để kiểm chứng.');
  a.fill('evUseful','Bác bỏ mở cửa hàng vì quá ngân sách.');a.fill('evAssumptions','Tăng số đơn có thể khiến chậm giao, chưa rõ nhu cầu.');a.fill('evVerify','Hai bạn từng bỏ bữa, cần hỏi thêm 5 bạn về lần gần nhất.');a.fill('evNextSteps','Lan hỏi 5 bạn trong 7 ngày, chi phí 0; 3 người gặp khó mới thử tiếp.');
  await a.run('wizSave()');
}

test('boot renders new content immediately and ignores unversioned server script',async()=>{
  const a=app();await Promise.resolve();await Promise.resolve();
  assert.match(a.nodes.get('playContent').innerHTML,/AI vừa giúp/);
  assert.match(a.nodes.get('scriptBlocks').innerHTML,/Bắt sóng/);
  assert.doesNotMatch(a.nodes.get('scriptBlocks').innerHTML,/Marketing cũ/);
  assert.match(a.nodes.get('speechFull').innerHTML,/Chào các bạn/);
  assert.match(a.nodes.get('roundTabs').innerHTML,/disabled/);
});
test('three rounds retain original problem, prior decision, interview and learning context',async()=>{
  const a=app();start(a);await finish(a);
  a.run('wizNewAttempt()');assert.equal(a.run('W.activity'),'validate');
  assert.equal(a.nodes.get('wProblem').value,'Sinh viên thường chờ mua bữa sáng quá lâu.');
  a.fill('twist','Ngân sách giảm một nửa, còn 500.000 đồng');a.fill('roundNotes','Phỏng vấn: bạn đang tự mang bánh. Nhóm suy luận nhu cầu trả tiền thấp.');a.run('useRoundPrompt()');await finish(a);
  a.run('wizNewAttempt()');assert.equal(a.run('W.activity'),'learn');
  a.fill('learnConcept','Điểm hòa vốn');a.fill('roundNotes','Nhóm nghĩ điểm hòa vốn là khi tổng doanh thu bằng tổng chi phí.');a.run('useRoundPrompt()');await finish(a);
  const asks=a.calls.filter(x=>x.action==='ask-ai');assert.equal(asks.length,3);
  assert.deepEqual(asks.map(x=>x.activity_type),['solve','validate','learn']);
  assert.ok(asks.every(x=>x.problem===asks[0].problem&&x.prompt.length<=1800));
  assert.match(asks[1].prompt,/Phỏng vấn/);assert.match(asks[1].prompt,/Quyết định lượt trước/);assert.match(asks[1].prompt,/500.000/);
  assert.match(asks[2].prompt,/Điểm hòa vốn/);assert.match(asks[2].prompt,/CHƯA đưa đáp án/);
  assert.equal(a.nodes.get('answerDetails').open,false);
  await a.run('wizSend()');assert.equal(a.calls.filter(x=>x.action==='ask-ai').length,3);
});
test('cannot skip saved reflection or ask without own thinking, twist and concept',async()=>{
  const a=app();a.run("chooseRound('learn')");assert.equal(a.run('W.activity'),'solve');
  start(a);a.fill('beforeAI','');await a.run('wizSend()');assert.equal(a.items.length,0);
  a.fill('beforeAI','Chọn thử bữa sáng đặt trước.');await a.run('wizSend()');await a.run('wizSave()');assert.equal(a.run('!!W.evaluated'),false);
  assert.match(a.nodes.get('studentMsg').textContent,/bốn ô/);
});
test('reload resumes saved answer and selected round without spending a new ask',async()=>{
  const a=app();start(a);await finish(a);a.run('advanceRound()');a.fill('roundNotes','Một người nói chưa muốn trả tiền, cần hỏi thêm.');
  const restored=app(a.storage);assert.equal(restored.run('W.activity'),'validate');assert.equal(restored.nodes.get('wRoom').value,'TEST01');
  assert.match(restored.nodes.get('beforeAI').value,/Chọn thử/);assert.match(restored.nodes.get('roundNotes').value,/chưa muốn trả tiền/);
  restored.run("chooseRound('solve')");assert.equal(restored.run('W.subId'),'submission-0');assert.equal(restored.run('!!W.evaluated'),true);
  await restored.run('wizSend()');assert.equal(restored.items.length,0);
});
test('room and team identities isolate drafts and preserve original group',()=>{
  const a=app();start(a);a.change('wTeam','2');assert.equal(a.nodes.get('wProblem').value,'');
  a.fill('wProblem','Vấn đề nhóm hai');a.change('wTeam','1');assert.match(a.nodes.get('wProblem').value,/bữa sáng/);
  a.change('wRoom','OTHER1');assert.equal(a.nodes.get('beforeAI').value,'');a.change('wRoom','TEST01');assert.match(a.nodes.get('beforeAI').value,/Chọn thử/);
});
test('API error releases busy state and keeps draft for recovery',async()=>{
  const a=app(new Map(),{failAsk:true});start(a);await a.run('wizSend()');
  assert.equal(a.run('!!W.busy'),false);assert.equal(a.run('W.subId'),'');assert.equal(a.nodes.get('wRoom').disabled,false);assert.match(a.nodes.get('studentMsg').textContent,/Mất kết nối/);assert.match(a.nodes.get('wPrompt').value,/3 cách thử/);
});
test('stage summaries show one card per team, history and escaped user text',async()=>{
  const a=app();start(a);await finish(a);a.items[0].evaluation.verify='<script>bad()</script>';
  a.fill('screenRoom','TEST01');await a.run('loadSubmissions()');const output=a.nodes.get('submissions').innerHTML;
  assert.match(output,/Thử nghiệm 7 ngày/);assert.match(output,/&lt;script&gt;bad/);assert.doesNotMatch(output,/<script>bad/);
  assert.equal((output.match(/<article /g)||[]).length,1);assert.match(output,/Hành trình 1\/3/);
});
test('personal reflection persists locally and never calls the API',()=>{
  const a=app();const before=a.calls.length;a.fill('exitChange','Tôi cần kiểm chứng trước khi tin.');a.fill('exitTopic','Marketing với AI');
  assert.equal(a.calls.length,before);const b=app(a.storage);assert.equal(b.nodes.get('exitChange').value,'Tôi cần kiểm chứng trước khi tin.');
});
