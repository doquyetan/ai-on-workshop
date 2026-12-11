/* Luồng thảo luận, bản nháp theo nhóm và phiếu cá nhân. Không gọi AI tự động. */
const DRAFT_FIELDS=['wProblem','wUserDesc','beforeAI','roundNotes','twist','learnConcept','wPrompt','wChosen','evUseful','evAssumptions','evVerify','evNextSteps'];
let workshopDraft={selected:'solve',rounds:{}};
let activeDraftKey='';
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
function identityKey(){const room=$('wRoom').value.trim().toUpperCase();return room?'aion_discussion_v1_'+room+'_'+$('wTeam').value:'';}
function saveWorkshopDraft(){
  if(!activeDraftKey)return;
  const fields=Object.fromEntries(DRAFT_FIELDS.map(id=>[id,$(id).value]));
  workshopDraft.selected=W.activity;
  workshopDraft.rounds[W.activity]={fields,subId:W.subId,answer:W.answer,evaluated:!!W.evaluated,step:W.step};
  writeLocal('aion_last_group_v1',{room:$('wRoom').value.trim().toUpperCase(),team:$('wTeam').value});
  const ok=writeLocal(activeDraftKey,workshopDraft);
  $('draftStatus').textContent=ok?'Đã giữ bản nháp trên thiết bị này · Không thay thế nút Lưu đánh giá lên phòng.':'Thiết bị không cho lưu bản nháp. Giữ trang mở và lưu đánh giá lên phòng.';
}
function loadWorkshopDraft(){
  activeDraftKey=identityKey();
  const draft=readLocal(activeDraftKey,{selected:'solve',rounds:{}});
  workshopDraft=draft&&typeof draft.rounds==='object'&&draft.rounds?draft:{selected:'solve',rounds:{}};
  const selected=WORKSHOP.stages.some(x=>x.id===workshopDraft.selected)?workshopDraft.selected:'solve';
  restoreRound(selected);
  $('draftStatus').textContent=activeDraftKey?'Bản nháp theo mã phòng và nhóm trên thiết bị này. Dùng cùng một thiết bị xuyên buổi.':'Nhập mã phòng và chọn nhóm để giữ bản nháp trên thiết bị này.';
}
function restoreRound(id){
  const data=workshopDraft.rounds[id];
  const previous=workshopDraft.rounds[WORKSHOP.stages[Math.max(0,WORKSHOP.stages.findIndex(x=>x.id===id)-1)].id];
  const common=previous?.fields||workshopDraft.rounds.solve?.fields||{};
  for(const field of DRAFT_FIELDS){$(field).value=data?.fields?.[field]??(['wProblem','wUserDesc','beforeAI'].includes(field)?common[field]||'':'');$(field).dispatchEvent(new Event('input',{bubbles:false}));}
  W.activity=id;W.subId=data?.subId||'';W.answer=data?.answer||'';W.evaluated=!!data?.evaluated;
  workshopDraft.selected=id;
  $('afterEval').classList.toggle('hidden',!W.evaluated);
  $('afterEval').style.display=W.evaluated?'flex':'';
  wizGo(W.subId?(W.evaluated?5:4):(data?.step>=1&&data.step<=3?data.step:1));
  renderRound();
}
function chooseRound(id){
  if(W.busy)return;
  const index=WORKSHOP.stages.findIndex(x=>x.id===id);
  if(index<0)return;
  if(index>0&&!workshopDraft.rounds[WORKSHOP.stages[index-1].id]?.evaluated){msg('studentMsg','Hãy hoàn thành và lưu đánh giá lượt trước trước khi chuyển chặng.','warning');return;}
  saveWorkshopDraft();restoreRound(id);saveWorkshopDraft();
}
function advanceRound(){
  if(!W.evaluated){msg('studentMsg','Lưu đánh giá của lượt này trước khi đi tiếp.','warning');return;}
  const next=WORKSHOP.stages[WORKSHOP.stages.findIndex(x=>x.id===W.activity)+1];
  if(next)chooseRound(next.id);else showTab('screen');
}
function renderRound(){
  const stage=WORKSHOP.stages.find(x=>x.id===W.activity)||WORKSHOP.stages[0];
  const roundNames=['Cùng nghĩ','Phản biện & bẻ lái','Học & tự giải thích'];
  $('roundTabs').innerHTML=WORKSHOP.stages.map((x,i)=>`<button type="button" aria-label="${esc(x.name)}" aria-pressed="${x.id===W.activity}" ${i>0&&!workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.evaluated?'disabled':''} onclick="chooseRound('${x.id}')"><span class="stage-number" aria-hidden="true">${workshopDraft.rounds[x.id]?.evaluated?'✓':String(i+1).padStart(2,'0')}</span><span class="stage-text"><strong>${roundNames[i]}</strong><small>${workshopDraft.rounds[x.id]?.evaluated?'Đã lưu phản tư':i>0&&!workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.evaluated?'Sau khi hoàn thành lượt trước':'Một lượt AI của nhóm'}</small></span></button>`).join('');
  $('roundBrief').innerHTML=`<h2>${esc(stage.name)}</h2><p>${esc(stage.task)}</p><span class="small">Chặng ${esc(stage.minute)} · Mỗi chặng dùng 1 trong 3 lượt của nhóm.</span>`;
  $('round2Fields').classList.toggle('hidden',W.activity!=='validate');
  $('round3Fields').classList.toggle('hidden',W.activity!=='learn');
  $('roundNotesLabel').textContent=W.activity==='learn'?'Trước AI: nhóm đang hiểu khái niệm này thế nào?':W.activity==='validate'?'Phỏng vấn chéo: nghe được gì? Điều nào là quan sát, điều nào là suy luận?':'Quan sát nào cho thấy đây là vấn đề có thật?';
  $('btnSend').disabled=!!W.subId||!!W.busy;
  $('nextRoundBtn').textContent=W.activity==='learn'?'Đến Sân khấu quyết định':'Sang lượt tiếp theo';
  $('groupRoles').textContent=WORKSHOP.roles.map((r,i)=>`${i+1}. ${r}`).join(' · ');
  $('answerDetails').open=W.activity!=='learn';
}
function setWorkshopBusy(busy){
  W.busy=busy;
  for(const id of ['wRoom','wTeam',...DRAFT_FIELDS])$(id).disabled=busy;
  renderRound();
  if(busy)for(const button of $('roundTabs').querySelectorAll('button'))button.disabled=true;
}
function useRoundPrompt(){
  const stage=WORKSHOP.stages.find(x=>x.id===W.activity);
  if($('wPrompt').value.trim()&&!confirm('Thay câu hỏi đang viết bằng khung gợi ý của lượt này?'))return;
  $('wPrompt').value=stage.prompt;$('wPrompt').dispatchEvent(new Event('input'));
}
function buildRoundPrompt(){
  const parts=[`Suy nghĩ ban đầu trước AI: ${$('beforeAI').value.trim()}`,`Ghi chép trước lượt này: ${$('roundNotes').value.trim()}`];
  if(W.activity==='validate')parts.push('Biến cố: '+$('twist').value);
  if(W.activity==='learn')parts.push('Khái niệm muốn học: '+$('learnConcept').value.trim());
  const i=WORKSHOP.stages.findIndex(x=>x.id===W.activity);
  if(i>0)parts.push('Quyết định lượt trước: '+(workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.fields?.wChosen||''));
  parts.push('Yêu cầu của nhóm: '+$('wPrompt').value.trim());
  return parts.join('\n');
}
function validateRound(){
  let error='';
  if(!$('wRoom').value.trim())error='Nhập mã phòng trước khi gửi.';
  else if($('wProblem').value.trim().length<8)error='Ghi rõ bài toán gốc trước khi hỏi AI.';
  else if($('beforeAI').value.trim().length<8)error='Nhóm hãy ghi lựa chọn ban đầu và lý do trước AI.';
  else if($('roundNotes').value.trim().length<8)error='Ghi suy nghĩ hoặc quan sát của nhóm trước lượt này.';
  else if(W.activity==='validate'&&!$('twist').value)error='Chọn một biến cố để phản biện ở lượt 2.';
  if(!error&&W.activity==='learn'&&$('learnConcept').value.trim().length<3)error='Chọn khái niệm nhóm cần học ở lượt 3.';
  if(!error&&$('wPrompt').value.trim().length<12)error='Viết câu hỏi ít nhất 12 ký tự hoặc dùng khung gợi ý rồi chỉnh lại.';
  if(!error&&buildRoundPrompt().length>1800)error='Tổng câu hỏi và ghi chép vượt 1.800 ký tự. Rút gọn phần câu hỏi hoặc ghi chép rồi gửi lại.';
  if(error){msg('studentMsg',error,'error');return false;}
  return true;
}
function validateReflection(){
  if(!W.subId){msg('studentMsg','Chưa có kết quả AI cho lượt này.','error');return false;}
  if(['wChosen','evUseful','evAssumptions','evVerify','evNextSteps'].some(id=>$(id).value.trim().length<5)){
    msg('studentMsg','Hãy ghi quyết định và đủ bốn ô phản tư (ít nhất 5 ký tự mỗi ô). Nếu chưa biết, ghi rõ điều chưa biết và cách tìm hiểu.','error');return false;
  }
  return true;
}
for(const id of DRAFT_FIELDS)$(id).addEventListener('input',()=>{if(!restoringDraft)saveWorkshopDraft();});
// Restoration dispatches input to refresh existing counters, without overwriting saved rounds.
let restoringDraft=false;
const restoreRoundContents=restoreRound;
restoreRound=function(id){restoringDraft=true;try{restoreRoundContents(id);}finally{restoringDraft=false;}};
for(const id of ['wRoom','wTeam'])$(id).addEventListener('change',()=>{saveWorkshopDraft();loadWorkshopDraft();});
window.addEventListener('pagehide',saveWorkshopDraft);
const lastGroup=readLocal('aion_last_group_v1',{});
if(!$('wRoom').value&&typeof lastGroup.room==='string')$('wRoom').value=lastGroup.room;
if(lastGroup.room===$('wRoom').value&&['1','2','3','4','5'].includes(lastGroup.team))$('wTeam').value=lastGroup.team;
loadWorkshopDraft();

const PLAY=[
  {name:'Bắt sóng',time:'0–12 phút',html:'<h2>AI vừa giúp bạn việc gì?</h2><p>Nhớ một lần cụ thể: bạn cần làm gì, AI giúp được gì, phần nào bạn vẫn phải tự làm?</p><p>2 phút tự nghĩ → 4 phút kể theo cặp → mời 3 chia sẻ ngắn.</p><div class="notice">Bạn có quyền chưa biết, phản biện và đổi ý. Không cần kể thông tin riêng tư.</div>'},
  {name:'Chọn phe',time:'12–25 phút',html:'<h2>Bạn muốn thử hướng nào?</h2><p>Ngân sách giả lập 1 triệu đồng, thời gian 7 ngày. Chọn A, B hoặc chưa đủ thông tin; hãy nói lý do.</p><div class="choice-grid"><article><h3>A · Bữa sáng đặt trước</h3><p>Nhận đơn, giao tại một điểm gần trường. Giá trị dự kiến: bớt chờ và đỡ bỏ bữa.</p></article><article><h3>B · Kết nối đồ dùng cũ</h3><p>Kết nối sinh viên mua bán sách và đồ dùng. Giá trị dự kiến: tiết kiệm và bớt đồ bỏ không.</p></article></div><details class="role-box"><summary>Mở dữ kiện bổ sung — sau khi chọn</summary><p><strong>Dữ kiện của tình huống giả lập:</strong> A chưa tính chi phí giao nhận, chỉ giao được một khung giờ. B có người nói thích nhưng chưa ai đồng ý đăng món đồ đầu tiên.</p><p>Bạn giữ hay đổi lựa chọn? Cần biết thêm gì? Không có phương án thắng chắc từ các thông tin này.</p></details>'},
  {name:'Hiểu vấn đề',time:'25–40 phút',html:'<h2>Chưa mở AI. Nhóm mình nghĩ gì?</h2><p>Chọn một vấn đề từng gặp: bữa ăn, đồ cũ, học nhóm, việc làm thêm, hoạt động CLB…</p><p><strong>Ai gặp? Khi nào? Đang xử lý ra sao?</strong> Ghi hướng muốn thử và một điều có thể khiến nhóm đổi ý.</p><p>Phân 6 vai, mở Bàn nhóm để ghi lại. Chưa gửi AI ở chặng này.</p><button class="primary" onclick="showTab(\'student\')">Mở Bàn nhóm</button>'},
  {name:'AI cùng nghĩ',time:'40–60 phút',html:'<h2>Chọn một phương án. Bác bỏ một gợi ý.</h2><p>Dùng lượt 1 để mở rộng cách nghĩ. Cả nhóm cân nhắc giá trị khách hàng, chi phí, thời gian và điều chưa biết.</p><p>12 phút hỏi và đọc → 8 phút ghi, lưu và chia sẻ. Không gửi lại để lấy câu trả lời đẹp hơn.</p><button class="primary" onclick="showTab(\'student\')">Đến lượt 1 trong Bàn nhóm</button>'},
  {name:'Nghe người thật',time:'60–75 phút',html:'<h2>Đổi ghế khách hàng</h2><p>Vòng phỏng vấn: 1 → 2 → 3 → 4 → 5 → 1. Mỗi nhóm 3 người đi hỏi, 3 người ở lại kể trải nghiệm thật.</p><p>Hỏi: “Lần gần nhất bạn gặp chuyện này?” · “Bạn đã làm gì?” · “Điều gì bất tiện nhất?”</p><p>7 phút trao đổi → 5 phút tổng hợp → 3 phút chốt. Tách lời đã nghe khỏi suy luận. Vài bạn cùng lớp chưa đại diện cho toàn thị trường.</p><div class="notice">75–85 phút: nghỉ giải lao và đổi vai.</div>'},
  {name:'Bẻ lái',time:'85–105 phút',html:'<h2>Điều kiện đổi, quyết định có đổi?</h2><p>Chọn một biến cố: ngân sách còn 500.000 đồng; có đối thủ miễn phí; khách hàng chưa muốn trả tiền.</p><p>5 phút tự bàn → 8 phút dùng lượt AI thứ hai → 7 phút ghi và lưu.</p><p>Chỉ ra một đánh đổi. Ghi <strong>Trước → Sau → Vì sao</strong>, rồi thiết kế thử nghiệm 7 ngày. Có thể giữ lựa chọn cũ nếu có căn cứ.</p>'},
  {name:'Bật cách học',time:'105–120 phút',html:'<h2>Hiểu đến đâu khi đóng đáp án?</h2><p>Chọn khái niệm đang cần. 3 phút tự giải thích trước AI. Dùng lượt 3 để lấy ví dụ và câu vận dụng chưa kèm đáp án.</p><p>Đóng phần trả lời AI → nói lại 30 giây theo cặp → trả lời một câu vận dụng bằng chính bài toán.</p><p>Ghi điều chưa hiểu và cách đối chiếu giáo trình hoặc tài liệu môn học. Định dạng đẹp không thay thế chỉ số hay bằng chứng.</p>'},
  {name:'Sàn quyết định',time:'120–140 phút',html:'<h2>Hai phút để làm rõ lựa chọn</h2><p>Mỗi nhóm: 2 phút trình bày + 1 phút nhận câu hỏi. Nói rõ vấn đề, quyết định trước/sau, điều học được và thử nghiệm 7 ngày.</p><p>Thử nghiệm cần: người làm, nguồn lực, chỉ số, ngưỡng tiếp tục hoặc đổi hướng. Chỉ rõ đâu là con số giả lập.</p><p>5 phút cuối: chọn thử nghiệm muốn tham gia và nêu lý do; ghi nhận ba giải bằng quan sát thực tế.</p><button class="primary" onclick="showTab(\'screen\')">Mở Sân khấu</button>'},
  {name:'Mang về',time:'140–150 phút',html:'<h2>Một điều đổi ý. Một việc sẽ thử.</h2><p>3 phút viết cá nhân → 3 chia sẻ tự nguyện → giơ tay chọn chủ đề tiếp theo.</p><p>Kiểm chứng ý tưởng · Marketing với AI · Học và làm việc nhóm với AI.</p><div class="notice">Làm rõ vấn đề trước khi hỏi · Kiểm tra điều đang tin · Tự giải thích lại điều vừa học.</div><button class="primary" onclick="showTab(\'reflection\')">Viết Phiếu ra về</button>'}
];
function showPlayStage(i){
  i=Math.max(0,Math.min(PLAY.length-1,i));
  const stage=PLAY[i];
  $('playStages').innerHTML=PLAY.map((x,n)=>`<button type="button" aria-pressed="${n===i}" onclick="showPlayStage(${n})"><span class="stage-number" aria-hidden="true">${String(n+1).padStart(2,'0')}</span><span class="stage-text"><strong>${esc(x.name)}</strong><small>${esc(x.time)}</small></span></button>`).join('');
  $('playContent').innerHTML=`<div class="stage-kicker"><span>CHẶNG ${String(i+1).padStart(2,'0')} / ${String(PLAY.length).padStart(2,'0')}</span><span class="time-pill">${esc(stage.time)}</span></div>${stage.html}<div class="stage-footer"><button class="secondary" ${i===0?'disabled':''} onclick="showPlayStage(${i-1})">← Chặng trước</button><span class="stage-count">Cùng hỏi · Cùng thử · Cùng đổi ý</span><button class="secondary" ${i===PLAY.length-1?'disabled':''} onclick="showPlayStage(${i+1})">Chặng tiếp →</button></div>`;
}
showPlayStage(0);
$('criteriaGrid').innerHTML=WORKSHOP.criteria.map(([name,description],i)=>`<article class="criterion"><span class="criterion-number">0${i+1}</span><h3>${esc(name)}</h3><p>${esc(description)}</p></article>`).join('');
$('speechFull').innerHTML=WORKSHOP.speech.map(x=>`<article class="speech-piece"><h2>${esc(x.title)}</h2><span class="small">${esc(x.time)}</span><p class="cue">${esc(x.cue)}</p><p>${esc(x.text)}</p></article>`).join('');
function resetWorkshopScript(){
  if(!confirm('Thay bản đang xem bằng kịch bản thảo luận mới? Bản trên máy chủ chỉ đổi khi bạn bấm Lưu kịch bản.'))return;
  scriptBlocks=JSON.parse(JSON.stringify(WORKSHOP.blocks));renderScript();$('scriptStatus').textContent='Đang dùng kịch bản thảo luận mới. Chưa lưu lên máy chủ.';
}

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
function downloadReflection(){downloadText('AI-On-phieu-ra-ve.txt',WORKSHOP.title+'\n\n'+EXIT_FIELDS.map((id,i)=>['Một điều khiến tôi đổi ý','Một việc tôi sẽ thử, và khi nào','Chủ đề muốn trao đổi tiếp','Điều muốn hỏi thêm'][i]+':\n'+$(id).value).join('\n\n'));}
function clearReflection(){if(!confirm('Xóa phiếu cá nhân trên thiết bị này?'))return;for(const id of EXIT_FIELDS)$(id).value='';try{localStorage.removeItem('aion_exit_v1');}catch{}$('exitStatus').textContent='Đã xóa phiếu trên thiết bị.';}

function togglePresentation(){
  const active=document.body.classList.toggle('presenting');
  $('presentationBtn').textContent=active?'Thoát trình chiếu · Esc':'Trình chiếu ↗';
  $('presentationBtn').setAttribute('aria-pressed',String(active));
  if(active)showTab('guide');
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('presenting'))togglePresentation();});
