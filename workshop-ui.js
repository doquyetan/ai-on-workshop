/* Nhập môn: dùng mẫu, gửi một lần, chọn hoặc kể lại bằng một câu. */
const DRAFT_FIELDS=['wProblem','wUserDesc','roundNotes','wPrompt','wChosen','evVerify'];
let workshopDraft={selected:'solve',rounds:{}};
let activeDraftKey='',restoringDraft=false;
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
function identityKey(){const room=$('wRoom').value.trim().toUpperCase();return room?'aion_beginner_v1_'+room+'_'+$('wTeam').value:'';}
function saveWorkshopDraft(){
  if(!activeDraftKey||restoringDraft)return;
  workshopDraft.selected=W.activity;
  workshopDraft.rounds[W.activity]={fields:Object.fromEntries(DRAFT_FIELDS.map(id=>[id,$(id).value])),subId:W.subId,answer:W.answer,evaluated:!!W.evaluated,step:W.step};
  writeLocal('aion_last_group_beginner',{room:$('wRoom').value.trim().toUpperCase(),team:$('wTeam').value});
  $('draftStatus').textContent=writeLocal(activeDraftKey,workshopDraft)?'Đã giữ bản nháp trên thiết bị này. Bấm Lưu để chia sẻ với cả phòng.':'Chưa giữ được bản nháp. Giữ trang mở và bấm Lưu khi xong.';
}
function loadWorkshopDraft(){
  activeDraftKey=identityKey();const data=readLocal(activeDraftKey,{selected:'solve',rounds:{}});
  workshopDraft=data&&data.rounds&&typeof data.rounds==='object'?data:{selected:'solve',rounds:{}};
  restoreRound(WORKSHOP.stages.some(x=>x.id===workshopDraft.selected)?workshopDraft.selected:'solve');
}
function restoreRound(id){
  restoringDraft=true;
  try{
    const data=workshopDraft.rounds[id],stage=WORKSHOP.stages.find(x=>x.id===id);
    for(const field of DRAFT_FIELDS)$(field).value=data?.fields?.[field]||'';
    $('wProblem').value=WORKSHOP.premise;$('wUserDesc').value='Sinh viên năm nhất, lần đầu tiếp cận AI. Cùng một tình huống, chỉ làm một việc nhỏ mỗi lượt.';
    if(!$('wPrompt').value)$('wPrompt').value=stage.prompt;
    W.activity=id;W.subId=data?.subId||'';W.answer=data?.answer||'';W.evaluated=!!data?.evaluated;
    workshopDraft.selected=id;
    $('wPrompt').dispatchEvent(new Event('input'));
    wizGo(W.subId?5:(data?.step===3?3:1));renderRound();
  }finally{restoringDraft=false;}
}
function chooseRound(id){
  if(W.busy)return;const i=WORKSHOP.stages.findIndex(x=>x.id===id);if(i<0)return;
  if(i>0&&!workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.evaluated){msg('studentMsg','Mình làm từng lượt nhé. Lưu câu trả lời của lượt trước rồi đi tiếp.','warning');return;}
  saveWorkshopDraft();restoreRound(id);saveWorkshopDraft();
}
function advanceRound(){
  if(!W.evaluated)return;
  const next=WORKSHOP.stages[WORKSHOP.stages.findIndex(x=>x.id===W.activity)+1];
  if(next){chooseRound(next.id);wizGo(3);saveWorkshopDraft();}else showTab('screen');
}
function renderRound(){
  const stage=WORKSHOP.stages.find(x=>x.id===W.activity),names=['Hỏi thử','Chọn điều phù hợp','Hiểu rồi nói lại'];
  $('roundTabs').innerHTML=WORKSHOP.stages.map((x,i)=>`<button type="button" aria-label="${esc(x.name)}" aria-pressed="${x.id===W.activity}" ${i>0&&!workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.evaluated?'disabled':''} onclick="chooseRound('${x.id}')"><span class="stage-number" aria-hidden="true">${workshopDraft.rounds[x.id]?.evaluated?'✓':i+1}</span><span class="stage-text"><strong>${names[i]}</strong><small>${workshopDraft.rounds[x.id]?.evaluated?'Đã xong':'Có mẫu để làm cùng'}</small></span></button>`).join('');
  $('roundBrief').innerHTML=`<h2>${esc(stage.name)}</h2><p>${esc(stage.task)}</p>`;
  $('sharedScenario').textContent=WORKSHOP.premise;$('groupRoles').textContent=WORKSHOP.roles.join('. ')+'.';
  $('notesField').classList.toggle('hidden',W.activity!=='validate');
  $('learningOptions').classList.toggle('hidden',W.activity!=='learn');$('learningHint').classList.toggle('hidden',W.activity!=='learn');
  $('choiceExample').textContent=stage.example;$('s4choiceLabel').textContent=stage.choice;
  $('wChosen').placeholder=W.activity==='learn'?'Theo nhóm, điều này có nghĩa là… Chưa hiểu thì ghi chỗ muốn hỏi lại.':'Nhóm chọn… vì… Hoặc: Nhóm chưa chọn được, muốn một ví dụ dễ hơn.';
  $('btnSend').disabled=!!W.subId||!!W.busy;$('wPrompt').readOnly=!!W.subId;
  $('nextRoundBtn').textContent=W.activity==='learn'?'Đến Sân khấu chia sẻ':'Sang lượt tiếp theo →';
  $('afterEval').classList.toggle('hidden',!W.evaluated);
  $('answerDetails').open=true;
}
function setWorkshopBusy(busy){W.busy=busy;for(const id of ['wRoom','wTeam',...DRAFT_FIELDS])$(id).disabled=busy;renderRound();if(busy)for(const button of $('roundTabs').querySelectorAll('button'))button.disabled=true;}
function useRoundPrompt(){
  if(W.subId||W.busy)return;
  const prompt=WORKSHOP.stages.find(x=>x.id===W.activity).prompt;
  if($('wPrompt').value&&$('wPrompt').value!==prompt&&!confirm('Điền lại câu mẫu? Câu bạn vừa sửa sẽ được thay thế.'))return;
  $('wPrompt').value=prompt;$('wPrompt').dispatchEvent(new Event('input'));
}
function useLearningPrompt(mode){
  if(W.subId||W.busy)return;
  const samples={simple:'Tôi là sinh viên năm nhất. Giải thích “nhu cầu của khách hàng” thật đơn giản, bằng ví dụ bữa sáng đặt trước. Tối đa 3 ý ngắn, tránh thuật ngữ.',example:'Cho tôi 2 ví dụ dễ hiểu về nhu cầu của sinh viên có tiết sớm khi ăn sáng. Giải thích vì sao món ăn là một cách đáp ứng nhu cầu. Ghi rõ là ví dụ minh họa.',question:'Tôi vừa tìm hiểu nhu cầu của khách hàng qua ví dụ bữa sáng. Hỏi tôi một câu thật dễ để thử nói lại điều đã hiểu. Chưa đưa đáp án, chưa cần tính toán.'};
  $('wPrompt').value=samples[mode]||WORKSHOP.stages[2].prompt;$('wPrompt').dispatchEvent(new Event('input'));
}
function buildRoundPrompt(){
  const parts=[$('wPrompt').value.trim()];
  if(W.activity==='validate'&&$('roundNotes').value.trim())parts.push('Một điều nhóm vừa nghe (ghi chép ban đầu, chưa đại diện mọi người): '+$('roundNotes').value.trim());
  const i=WORKSHOP.stages.findIndex(x=>x.id===W.activity);
  if(i>0){const previous=workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.fields?.wChosen;if(previous)parts.push('Nhóm đã chọn ở lượt trước: '+previous);}
  return parts.join('\n');
}
function validateRound(){
  let error='';
  if(!$('wRoom').value.trim())error='Nhập mã phòng trên màn chiếu nhé.';
  else if($('wPrompt').value.trim().length<12)error='Dùng nút Điền lại câu mẫu để có câu hỏi bắt đầu nhé.';
  else if(buildRoundPrompt().length>1800)error='Câu hỏi hơi dài. Rút ngắn một chút hoặc dùng lại mẫu nhé.';
  if(error){msg('studentMsg',error,'error');return false;}return true;
}
function validateReflection(){
  if(!W.subId){msg('studentMsg','Gửi câu hỏi và đọc AI trước nhé.','error');return false;}
  if($('wChosen').value.trim().length<3){msg('studentMsg','Ghi một câu nhóm chọn hoặc hiểu được nhé. “Chưa hiểu, muốn một ví dụ” cũng được.','error');return false;}return true;
}
for(const id of DRAFT_FIELDS)$(id).addEventListener('input',saveWorkshopDraft);
for(const id of ['wRoom','wTeam'])$(id).addEventListener('change',()=>{saveWorkshopDraft();loadWorkshopDraft();});
window.addEventListener('pagehide',saveWorkshopDraft);
const lastGroup=readLocal('aion_last_group_beginner',{});
if(!$('wRoom').value&&typeof lastGroup.room==='string')$('wRoom').value=lastGroup.room;
if(lastGroup.room===$('wRoom').value&&['1','2','3','4','5'].includes(lastGroup.team))$('wTeam').value=lastGroup.team;
loadWorkshopDraft();

const PLAY=WORKSHOP.speech.map((x,i)=>({name:x.title.replace(/^Lượt \d: /,''),time:x.time,html:
  i===1?`<h2>Xem một lượt mẫu trước nhé</h2><p>${esc(WORKSHOP.premise)}</p><div class="choice-grid"><article><h3>1. Dùng câu mẫu</h3><p>“Gợi ý 3 câu hỏi đơn giản về thói quen ăn sáng của các bạn có tiết sớm.”</p></article><article><h3>2. Đọc rồi chọn</h3><p><strong>Ví dụ giả lập:</strong> “Sáng nay bạn ăn sáng thế nào?” Nhóm chọn vì câu này dễ kể chuyện thật.</p></article></div><p>Người điều phối đọc mẫu và giải thích thao tác. Câu trả lời thật có thể khác. Demo AI trực tiếp dùng phòng thử riêng.</p>`:
  `<h2>${esc(x.title)}</h2><p>${esc(x.cue)}</p>${i===2||i===3||i===6||i===7?'<button class="primary" onclick="showTab(\'student\')">Mở Bàn nhóm →</button>':i===8?'<button class="primary" onclick="showTab(\'screen\')">Mở Sân khấu</button>':i===9?'<button class="primary" onclick="showTab(\'reflection\')">Viết một điều mang về</button>':''}<div class="notice">${i===0?'Chưa dùng AI cũng được. Hãy kể một việc bạn muốn nhờ AI giúp.':i===4?'Hỏi một bạn bên cạnh, rồi đổi lượt. Chỉ cần nhớ một điều vừa nghe.':'Được dùng mẫu, được hỏi lại và được nói “chưa biết”. Mình làm từng bước.'}</div>`}));
function showPlayStage(i){
  i=Math.max(0,Math.min(PLAY.length-1,i));const stage=PLAY[i];
  $('playStages').innerHTML=PLAY.map((x,n)=>`<button type="button" aria-pressed="${n===i}" onclick="showPlayStage(${n})"><span class="stage-number" aria-hidden="true">${n+1}</span><span class="stage-text"><strong>${esc(x.name)}</strong><small>${esc(x.time)}</small></span></button>`).join('');
  $('playContent').innerHTML=`<div class="stage-kicker"><span>CHẶNG ${i+1} / ${PLAY.length}</span><span class="time-pill">${esc(stage.time)}</span></div>${stage.html}<div class="stage-footer"><button class="secondary" ${i===0?'disabled':''} onclick="showPlayStage(${i-1})">← Chặng trước</button><span class="stage-count">Xem mẫu · Làm cùng · Tự thử</span><button class="secondary" ${i===PLAY.length-1?'disabled':''} onclick="showPlayStage(${i+1})">Chặng tiếp →</button></div>`;
}
showPlayStage(0);
$('criteriaGrid').innerHTML=WORKSHOP.criteria.map(([name,description],i)=>`<article class="criterion"><span class="criterion-number">0${i+1}</span><h3>${esc(name)}</h3><p>${esc(description)}</p></article>`).join('');
$('speechFull').innerHTML=WORKSHOP.speech.map(x=>`<article class="speech-piece"><h2>${esc(x.title)}</h2><span class="small">${esc(x.time)}</span><p class="cue">${esc(x.cue)}</p><p>${esc(x.text)}</p></article>`).join('');
function resetWorkshopScript(){if(!confirm('Dùng lại kịch bản nhập môn? Bản máy chủ chỉ đổi khi bấm Lưu.'))return;scriptBlocks=JSON.parse(JSON.stringify(WORKSHOP.blocks));renderScript();$('scriptStatus').textContent='Kịch bản nhập môn. Chưa lưu lên máy chủ.';}

const EXIT_FIELDS=['exitChange','exitAction','exitTopic','exitOther'];
const exitDraft=readLocal('aion_exit_v1',{});
for(const id of EXIT_FIELDS){
  $(id).value=typeof exitDraft[id]==='string'?exitDraft[id]:'';
  $(id).addEventListener('input',()=>{
    const ok=writeLocal('aion_exit_v1',Object.fromEntries(EXIT_FIELDS.map(k=>[k,$(k).value])));
    $('exitStatus').textContent=ok?'Đã giữ phiếu riêng trên thiết bị này.':'Không lưu được trên thiết bị. Bạn có thể tải phiếu về.';
  });
}
function downloadText(filename,text){
  const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function downloadReflection(){downloadText('AI-On-phieu-ra-ve.txt',WORKSHOP.title+'\n\n'+EXIT_FIELDS.map((id,i)=>['Một điều hôm nay tôi hiểu thêm','Một việc nhỏ tôi muốn thử','Chủ đề muốn trao đổi tiếp','Điều muốn hỏi thêm'][i]+':\n'+$(id).value).join('\n\n'));}
function clearReflection(){if(!confirm('Xóa phiếu cá nhân trên thiết bị này?'))return;for(const id of EXIT_FIELDS)$(id).value='';try{localStorage.removeItem('aion_exit_v1');}catch{}$('exitStatus').textContent='Đã xóa phiếu trên thiết bị.';}

function togglePresentation(){
  const active=document.body.classList.toggle('presenting');
  $('presentationBtn').textContent=active?'Thoát trình chiếu · Esc':'Trình chiếu ↗';
  $('presentationBtn').setAttribute('aria-pressed',String(active));
  if(active)showTab('guide');
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('presenting'))togglePresentation();});
