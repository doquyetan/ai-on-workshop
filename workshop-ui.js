/* Nhập môn: dùng mẫu, gửi một lần, chọn hoặc kể lại bằng một câu. */
const DRAFT_FIELDS=['wProblem','wUserDesc','beforeThought','learnTopic','roundNotes','wPrompt','wChosen','evVerify'];
let workshopDraft={selected:'solve',rounds:{}};
let activeDraftKey='',restoringDraft=false;
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
function identityKey(){const room=$('wRoom').value.trim().toUpperCase();return room?'aion_journey_v1_'+room+'_'+$('wTeam').value:'';}
function saveWorkshopDraft(){
  if(!activeDraftKey||restoringDraft)return;
  workshopDraft.selected=W.activity;
  workshopDraft.rounds[W.activity]={fields:Object.fromEntries(DRAFT_FIELDS.map(id=>[id,$(id).value])),subId:W.subId,answer:W.answer,evaluated:!!W.evaluated,step:W.step};
  writeLocal('aion_last_group_journey',{room:$('wRoom').value.trim().toUpperCase(),team:$('wTeam').value});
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
    $('wProblem').value=id==='learn'?'Nội dung muốn học: '+($('learnTopic').value.trim()||'chưa ghi'):WORKSHOP.premise;$('wUserDesc').value='Sinh viên năm nhất, lần đầu tiếp cận AI. Cùng một tình huống, chỉ làm một việc nhỏ mỗi lượt.';
    if(!$('wPrompt').value)$('wPrompt').value=stage.prompt.replace('[chủ đề]',$('learnTopic').value.trim()||'[nội dung nhóm chọn]');
    $('learnTopic').dataset.applied=$('learnTopic').value.trim();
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
  const stage=WORKSHOP.stages.find(x=>x.id===W.activity),names=['BẬT · Nhìn vấn đề','NGHĨ · Tự lựa chọn','HỌC · Tự giải thích'];
  $('roundTabs').innerHTML=WORKSHOP.stages.map((x,i)=>`<button type="button" aria-label="${esc(x.name)}" aria-pressed="${x.id===W.activity}" ${i>0&&!workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.evaluated?'disabled':''} onclick="chooseRound('${x.id}')"><span class="stage-number" aria-hidden="true">${workshopDraft.rounds[x.id]?.evaluated?'✓':i+1}</span><span class="stage-text"><strong>${names[i]}</strong><small>${workshopDraft.rounds[x.id]?.evaluated?'Đã xong':'Có mẫu để làm cùng'}</small></span></button>`).join('');
  $('roundBrief').innerHTML=`${W.activity!=='learn'?'<p class="scenario-inline"><strong>Tình huống chung:</strong> '+esc(WORKSHOP.premise)+'</p>':''}<h2>${esc(stage.name)}</h2><p>${esc(stage.task)}</p>`;
  $('sharedScenario').textContent=WORKSHOP.premise;$('groupRoles').textContent=WORKSHOP.roles.join('. ')+'.';
  $('notesField').classList.toggle('hidden',W.activity!=='validate');
  $('learningOptions').classList.toggle('hidden',W.activity!=='learn');$('learningHint').classList.toggle('hidden',W.activity!=='learn');
  $('choiceExample').textContent=stage.example;$('s4choiceLabel').textContent=stage.choice;
  $('wChosen').placeholder=W.activity==='learn'?'Theo nhóm, điều này có nghĩa là… Chưa hiểu thì ghi chỗ muốn hỏi lại.':'Nhóm chọn… vì… Hoặc: Nhóm chưa chọn được, muốn một ví dụ dễ hơn.';
  $('btnSend').disabled=!!W.subId||!!W.busy;$('wPrompt').readOnly=!!W.subId;$('beforeThought').readOnly=!!W.subId;$('learnTopic').readOnly=!!W.subId;
  $('nextRoundBtn').textContent=W.activity==='learn'?'Đến Sân khấu chia sẻ':'Sang lượt tiếp theo →';
  $('afterEval').classList.toggle('hidden',!W.evaluated);
  $('topicField').classList.toggle('hidden',W.activity!=='learn');
  $('causeChoices').classList.toggle('hidden',W.activity!=='solve');
  $('beforeLabel').textContent=W.activity==='solve'?'Lúc đầu nhóm đoán nguyên nhân là gì?':W.activity==='validate'?'Nếu chưa hỏi AI, nhóm muốn làm gì tiếp?':'Hiện nhóm hiểu gì hoặc chưa rõ chỗ nào về nội dung này?';
}
function setWorkshopBusy(busy){W.busy=busy;for(const id of ['wRoom','wTeam',...DRAFT_FIELDS])$(id).disabled=busy;renderRound();if(busy)for(const button of $('roundTabs').querySelectorAll('button'))button.disabled=true;}
function useRoundPrompt(){
  if(W.subId||W.busy)return;
  const prompt=WORKSHOP.stages.find(x=>x.id===W.activity).prompt.replace('[chủ đề]',$('learnTopic').value||'Nhu cầu khách hàng');
  if($('wPrompt').value&&$('wPrompt').value!==prompt&&!confirm('Điền lại câu mẫu? Câu bạn vừa sửa sẽ được thay thế.'))return;
  $('wPrompt').value=prompt;$('wPrompt').dispatchEvent(new Event('input'));
}
function useLearningPrompt(mode){
  if(W.subId||W.busy)return;
  const topic=$('learnTopic').value.trim();
  if(!topic){msg('studentMsg','Chọn một nội dung gợi ý hoặc ghi nội dung nhóm muốn hiểu trước nhé.','error');return;}
  const samples={simple:`Tôi là sinh viên năm nhất. Giải thích ${topic} bằng lời dễ hiểu và một ví dụ gần sinh viên. Tối đa 3 ý ngắn; nói rõ ví dụ là minh họa. Mời tôi tự giải thích lại.`,example:`Cho tôi 2 ví dụ dễ hiểu về ${topic}, ghi rõ là minh họa. Sau đó gợi ý cách tôi tự tạo một ví dụ khác để kiểm tra mình hiểu. Không chấm điểm.`,question:`Tôi đang học ${topic}. Hỏi tôi một câu vận dụng đơn giản để thử hiểu biết. Chưa đưa đáp án. Nếu tôi chưa biết, gợi ý một bước nhỏ để tự nghĩ.`};
  $('wPrompt').value=samples[mode]||WORKSHOP.stages[2].prompt;$('wPrompt').dispatchEvent(new Event('input'));
}
function buildRoundPrompt(){
  const parts=[$('wPrompt').value.trim(),'Ý nhóm trước khi hỏi AI: '+$('beforeThought').value.trim()];
  if(W.activity==='learn')$('wProblem').value='Nội dung muốn học: '+($('learnTopic').value.trim()||'Nhu cầu khách hàng');
  if(W.activity==='validate'&&$('roundNotes').value.trim())parts.push('Một điều nhóm vừa nghe (ghi chép ban đầu, chưa đại diện mọi người): '+$('roundNotes').value.trim());
  const i=WORKSHOP.stages.findIndex(x=>x.id===W.activity);
  if(i>0&&W.activity!=='learn'){const previous=workshopDraft.rounds[WORKSHOP.stages[i-1].id]?.fields?.wChosen;if(previous)parts.push('Nhóm đã chọn ở lượt trước: '+previous);}
  return parts.join('\n');
}
function validateRound(){
  let error='';
  if(!$('wRoom').value.trim())error='Nhập mã phòng trên màn chiếu nhé.';
  else if($('beforeThought').value.trim().length<3)error='Dành một chút để ghi ý của nhóm trước nhé. Có thể ghi "chưa biết, cần hỏi thêm…"';
  else if($('wPrompt').value.trim().length<12)error='Dùng nút Điền lại câu mẫu để có câu hỏi bắt đầu nhé.';
  else if(W.activity==='learn'&&!$('learnTopic').value.trim())error='Chọn một nội dung gợi ý hoặc ghi nội dung nhóm muốn hiểu nhé.';
  else if(buildRoundPrompt().length>1800)error='Câu hỏi hơi dài. Rút ngắn một chút hoặc dùng lại mẫu nhé.';
  if(error){msg('studentMsg',error,'error');return false;}return true;
}
function validateReflection(){
  if(!W.subId){msg('studentMsg','Gửi câu hỏi và đọc AI trước nhé.','error');return false;}
  if($('wChosen').value.trim().length<3){msg('studentMsg','Ghi một câu nhóm chọn hoặc hiểu được nhé. "Chưa hiểu, muốn một ví dụ" cũng được.','error');return false;}return true;
}
for(const id of DRAFT_FIELDS)$(id).addEventListener('input',saveWorkshopDraft);
for(const id of ['wRoom','wTeam'])$(id).addEventListener('change',()=>{saveWorkshopDraft();loadWorkshopDraft();});
window.addEventListener('pagehide',saveWorkshopDraft);
const lastGroup=readLocal('aion_last_group_journey',{});
if(!$('wRoom').value&&typeof lastGroup.room==='string')$('wRoom').value=lastGroup.room;
if(lastGroup.room===$('wRoom').value&&['1','2','3','4','5'].includes(lastGroup.team))$('wTeam').value=lastGroup.team;
loadWorkshopDraft();

const VIEW_COPY=[
 ['Thẻ 365.000đ, uống cà phê cả năm — lỗ hay lời?','Quán thuê mặt bằng 1 tỷ/tháng, bán cà phê 1.000đ/ly. Theo bạn, họ đang lỗ hay đang lời? Nghĩ 30 giây.','Tư duy kinh doanh: đáp án nằm ở những điều mình chưa thấy.'],
 ['Quán giảm giá, vì sao vẫn ít người mua?','Bạn đang đoán do giá, món, thời gian chờ hay vị trí? Tự nghĩ 60 giây rồi nói với bạn bên cạnh. Chưa đủ thông tin cũng là một câu trả lời.','BẬT tư duy kinh doanh: hiểu vấn đề trước khi tìm giải pháp.'],
 [],
 ['Một thiết bị, cả nhóm cùng nghĩ','Quét QR, nhập mã phòng và chọn nhóm. Một bạn thao tác, những bạn khác cùng đọc, nói và góp ý. Tình huống và câu hỏi đã có sẵn.','Không cần biết cách viết prompt. Đừng gửi trước khi nhóm ghi ý mình.'],
 ['BẬT: từ nguyên nhân mình đoán đến điều cần hỏi','Ghi một nguyên nhân bạn đang đoán, rồi gửi câu mẫu cho AI. Chọn một câu hỏi để tìm hiểu trải nghiệm thật của người mua.','Mang về: mình đang đoán gì và sẽ hỏi gì để biết rõ hơn?'],
 ['Nghỉ một chút, đổi vai cho nhau','Nghỉ 7 phút. Đổi người thao tác và người chia sẻ. Nhớ một điều vừa nhận ra khác với dự đoán ban đầu.','Ai cũng có lượt tham gia.'],
 ['NGHĨ: nếu là nhóm mình, sẽ chọn gì?','Ghi cách nhóm muốn làm trước AI. Đọc ba gợi ý rồi chọn một cách vừa sức và nói vì sao. Được giữ lựa chọn cũ.','Mang về: một lựa chọn có lý do của chính nhóm, không phải của AI.'],
 ['HỌC: đã hiểu đến đâu khi đóng đáp án?','Chọn nội dung môn học muốn hiểu. Ghi chỗ chưa rõ, nhờ AI giải thích rồi đóng gợi ý. Kể lại và tạo một ví dụ khác.','Mang về: một điều tự giải thích được hoặc một chỗ biết mình cần học tiếp.'],
 ['Nhìn lại cách nghĩ và cách học','Mỗi nhóm một phút: Lúc đầu nghĩ… Bây giờ chọn… vì… Khi học, nhóm tự giải thích được… bằng ví dụ…','Không cần đổi ý để làm vừa lòng AI. Điều quan trọng là lý do và cách tự kiểm tra.'],
 ['Hỏi đáp mở: hỏi bất kỳ điều gì','Về AI, cách học, kinh doanh hoặc buổi hôm nay. Giơ tay hoặc viết ra giấy gửi lên.','Không có câu hỏi sai. Điều bạn thắc mắc có thể cũng là điều bạn khác muốn biết.'],
 ['Bạn sẽ mang cách nghĩ, cách học nào về?','Ghi một thay đổi trong cách nhìn vấn đề và một cách học muốn thử tiếp. Chia sẻ tự nguyện và chọn chủ đề cho buổi sau.','AI On: hiểu vấn đề, tự chọn có lý do, hiểu bằng lời mình.']
];
/* Dán mã video YouTube (không công khai) vào đây: 11 ký tự sau "v=" trong link. Để trống thì hiện ghi chú chờ. */
const THINKING_VIDEO_ID='';
function thinkingVideoHtml(){
  if(!/^[A-Za-z0-9_-]{11}$/.test(THINKING_VIDEO_ID))return '<div class="notice">Video “AI và tư duy hệ thống” sẽ hiện ở đây khi có link.</div>';
  return `<div style="position:relative;width:100%;max-width:820px;margin:1rem auto"><div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px"><iframe src="https://www.youtube-nocookie.com/embed/${THINKING_VIDEO_ID}?rel=0" title="AI và tư duy hệ thống" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen loading="lazy"></iframe></div></div>`;
}
const PLAY=WORKSHOP.speech.map((x,i)=>({name:x.title,time:x.time,html:
  i===0?`<h2>Thẻ 365.000đ — uống cà phê cả năm</h2><div style="position:relative;width:100%;max-width:360px;margin:0 auto"><div style="position:relative;padding-bottom:177.78%;height:0;overflow:hidden;border-radius:12px"><iframe src="https://www.youtube.com/embed/8vNi6RO_BcQ?cc_load_policy=0&iv_load_policy=3&rel=0" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen loading="lazy"></iframe></div></div><div class="choice-grid" style="margin-top:1rem"><article><h3>❶ Lỗ hay lời?</h3><p>Quán thuê 1 tỷ/tháng, bán 1.000đ/ly. Theo bạn?</p></article><article><h3>❷ Sao phải uống tại chỗ?</h3><p>Không cho mang đi, không cho mượn thẻ — vì lý do gì?</p></article><article><h3>❸ Bạn sẽ đến bao nhiêu lần?</h3><p>365 ngày hay ít hơn nhiều? Nghĩ con số thật.</p></article></div><div class="notice">Mình sẽ phân tích sau buổi. Bây giờ giữ câu trả lời của bạn.</div>`:
  i===1?`<h2>Tình huống kinh doanh</h2><div style="display:flex;gap:1.5rem;align-items:flex-start;flex-wrap:wrap;margin:1rem 0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" style="flex:0 0 auto;width:100%;max-width:320px;border-radius:12px;background:#f8f9fa" role="img" aria-label="Minh họa quán cơm"><rect width="320" height="220" fill="#f0f4f8"/><rect x="60" y="40" width="200" height="110" rx="8" fill="#fff" stroke="#c9d1d9" stroke-width="1.5"/><rect x="60" y="40" width="200" height="30" rx="8" fill="#5546d7"/><rect x="60" y="62" width="200" height="88" rx="0" fill="#fff"/><text x="160" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="system-ui">CƠM NHÀ</text><text x="160" y="60" text-anchor="middle" font-size="10" font-weight="400" fill="rgba(255,255,255,.7)" font-family="system-ui" dy="13">Ngay cổng trường đại học</text><rect x="75" y="90" width="50" height="30" rx="4" fill="#e9ecef" stroke="#dee2e6"/><rect x="135" y="90" width="50" height="30" rx="4" fill="#e9ecef" stroke="#dee2e6"/><rect x="195" y="90" width="50" height="30" rx="4" fill="#e9ecef" stroke="#dee2e6"/><text x="100" y="109" text-anchor="middle" font-size="9" fill="#adb5bd" font-family="system-ui">đang trống</text><text x="160" y="109" text-anchor="middle" font-size="9" fill="#adb5bd" font-family="system-ui">đang trống</text><text x="220" y="109" text-anchor="middle" font-size="9" fill="#adb5bd" font-family="system-ui">đang trống</text><rect x="85" y="130" width="30" height="4" rx="2" fill="#e9ecef"/><rect x="145" y="130" width="30" height="4" rx="2" fill="#e9ecef"/><rect x="205" y="130" width="30" height="4" rx="2" fill="#e9ecef"/><rect x="200" y="45" width="55" height="20" rx="4" fill="#fa5252"/><text x="227" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="system-ui">-20%</text><text x="160" y="175" text-anchor="middle" font-size="11" fill="#868e96" font-family="system-ui">Chỉ 15 khách/ngày</text><text x="160" y="192" text-anchor="middle" font-size="10" fill="#adb5bd" font-family="system-ui">Quán đối diện (giá cao hơn) luôn đông</text></svg></div><div style="background:#f8f9fa;border-radius:12px;padding:1.2rem;margin:1rem 0;border-left:4px solid #5546d7"><p style="margin:0 0 .5rem;font-weight:700;font-size:1.05rem">Quán “Cơm Nhà” ngay cổng trường đại học</p><p style="margin:0 0 .8rem;line-height:1.6">Mở được 6 tháng. Chủ quán thấy ít sinh viên ghé dù đã:</p><ul style="margin:0 0 .8rem;padding-left:1.2rem;line-height:1.8"><li>Giảm <strong>20%</strong> toàn menu</li><li>Thêm món mới mỗi tuần</li><li>Đăng bài lên nhóm Facebook sinh viên</li></ul><p style="margin:0;line-height:1.6">Trung bình chỉ <strong>15 khách/ngày</strong>. Trong khi quán đối diện — giá cao hơn — luôn đông.</p></div><div class="choice-grid" style="margin-top:1rem"><article style="border-left:4px solid #5546d7"><h3>Câu hỏi cho bạn</h3><p>Nếu là bạn, bạn nghĩ vì sao? Tự nghĩ 60 giây rồi nói với bạn bên cạnh.</p></article><article style="border-left:4px solid #868e96"><h3>Lưu ý</h3><p>Chưa đủ thông tin cũng là một câu trả lời. Chưa cần AI.</p></article></div><div class="notice">BẬT tư duy kinh doanh: hiểu vấn đề trước khi tìm giải pháp.</div>`:
  i===2?`<h2 style="margin-bottom:.3rem">Làm mẫu: 3 bước từ đoán sang hỏi</h2><p style="color:#868e96;margin-top:0">Tôi sẽ làm mẫu. Lát nữa nhóm bạn làm đúng như vậy.</p><div style="display:flex;flex-direction:column;gap:1rem;margin:1.2rem 0"><div style="display:flex;gap:1rem;align-items:flex-start;background:#f8f9fa;border-radius:12px;padding:1.2rem;border-left:4px solid #5546d7"><div style="flex:0 0 auto;width:36px;height:36px;border-radius:50%;background:#5546d7;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.1rem">1</div><div><p style="margin:0 0 .3rem;font-weight:700">Ghi điều mình đang đoán</p><p style="margin:0;padding:.5rem .8rem;background:#fff;border-radius:8px;border:1px solid #dee2e6;font-style:italic;color:#495057">Tôi đoán ít khách vì giá cao.</p><p style="margin:.4rem 0 0;font-size:.85rem;color:#868e96">Đây là suy nghĩ của mình — chưa phải sự thật.</p></div></div><div style="display:flex;gap:1rem;align-items:flex-start;background:#f8f9fa;border-radius:12px;padding:1.2rem;border-left:4px solid #5546d7"><div style="flex:0 0 auto;width:36px;height:36px;border-radius:50%;background:#5546d7;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.1rem">2</div><div><p style="margin:0 0 .3rem;font-weight:700">Gửi câu mẫu — nhờ AI mở thêm góc nhìn</p><p style="margin:0;padding:.5rem .8rem;background:#edf2ff;border-radius:8px;border:1px solid #bac8ff;color:#364fc7;font-size:.9rem">GIẢ LẬP · AI gợi ý: có thể do chờ lâu, món chưa hợp, hoặc khách chưa biết quán.</p><p style="margin:.4rem 0 0;font-size:.85rem;color:#868e96">Câu mẫu có sẵn, bạn chỉ cần bấm gửi.</p></div></div><div style="display:flex;gap:1rem;align-items:flex-start;background:#f8f9fa;border-radius:12px;padding:1.2rem;border-left:4px solid #087e5b"><div style="flex:0 0 auto;width:36px;height:36px;border-radius:50%;background:#087e5b;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.1rem">3</div><div><p style="margin:0 0 .3rem;font-weight:700">Chọn một câu hỏi để tìm hiểu thật</p><p style="margin:0;padding:.5rem .8rem;background:#ebfbee;border-radius:8px;border:1px solid #b2f2bb;color:#2b8a3e;font-weight:600">Lần gần nhất bạn chọn quán khác là vì điều gì?</p><p style="margin:.4rem 0 0;font-size:.85rem;color:#868e96">Hỏi người mua thật, không đoán thêm.</p></div></div></div><div class="notice">Không có đáp án bí mật. Điều thay đổi là cách bạn hiểu vấn đề, không phải do câu trả lời dài hơn.</div>`:
  `<h2>${esc(VIEW_COPY[i][0])}</h2><p>${esc(VIEW_COPY[i][1])}</p>${i===8?thinkingVideoHtml():''}${i===3||i===4?`<button class="primary" onclick="enterPractice('solve')">Vào thực hành →</button>`:i===6?`<button class="primary" onclick="enterPractice('validate')">Vào thực hành →</button>`:i===7?`<button class="primary" onclick="enterPractice('learn')">Vào thực hành →</button>`:i===8?'<button class="primary" onclick="showTab(\'screen\')">Nhìn lại cách nghĩ và cách học</button>':i===10?'<button class="primary" onclick="showTab(\'reflection\')">Ghi điều mang về</button>':''}<div class="notice">${esc(VIEW_COPY[i][2])}</div>`}));
function enterPractice(activity){
  showTab('student');
  if(typeof timedState!=='undefined'&&timedState?.timed_mode){
    if(timedState.active_activity){saveWorkshopDraft();restoreRound(timedState.active_activity);}
  }else if(activity)chooseRound(activity);
  if($('wRoom').value.trim())wizGo(W.subId?5:3);
  $('student').scrollIntoView({behavior:'smooth',block:'start'});
}
function chooseCause(cause){if(W.subId||W.busy)return;$('beforeThought').value=cause==='chưa đủ thông tin'?'Nhóm chưa đủ thông tin, cần hỏi người mua.':'Nhóm đang đoán do '+cause+'.';$('beforeThought').dispatchEvent(new Event('input'));}
function syncLearnTopic(){
  const field=$('learnTopic'),next=field.value.trim(),old=field.dataset.applied||'[nội dung nhóm chọn]';
  if(W.subId||W.busy||W.activity!=='learn')return;
  if(next&&next!==old&&$('wPrompt').value.includes(old)){$('wPrompt').value=$('wPrompt').value.split(old).join(next);$('wPrompt').dispatchEvent(new Event('input'));}
  if(next)field.dataset.applied=next;
  $('wProblem').value='Nội dung muốn học: '+(next||'chưa ghi');
}
$('learnTopic').addEventListener('input',syncLearnTopic);
function pickLearnTopic(topic){if(W.subId||W.busy)return;const field=$('learnTopic');field.value=topic;syncLearnTopic();}
function showPlayStage(i){
  i=Math.max(0,Math.min(PLAY.length-1,i));const stage=PLAY[i];
  $('playStages').innerHTML=PLAY.map((x,n)=>`<button type="button" aria-pressed="${n===i}" onclick="showPlayStage(${n})"><span class="stage-number" aria-hidden="true">${n+1}</span><span class="stage-text"><strong>${esc(x.name)}</strong><small>${esc(x.time)}</small></span></button>`).join('');
  $('playContent').innerHTML=`<div class="stage-kicker"><span>CHẶNG ${i+1} / ${PLAY.length}</span><span class="time-pill">${esc(stage.time)}</span></div>${stage.html}<div class="stage-footer"><button class="secondary" ${i===0?'disabled':''} onclick="showPlayStage(${i-1})">← Chặng trước</button><span class="stage-count">BẬT tư duy · NGHĨ có lý do · HỌC chủ động</span><button class="secondary" ${i===PLAY.length-1?'disabled':''} onclick="showPlayStage(${i+1})">Chặng tiếp →</button></div>`;
}
showPlayStage(0);
$('criteriaGrid').innerHTML=WORKSHOP.criteria.map(([name,description],i)=>`<article class="criterion"><span class="criterion-number">0${i+1}</span><h3>${esc(name)}</h3><p>${esc(description)}</p></article>`).join('');
$('speechFull').innerHTML=WORKSHOP.speech.map(x=>`<article class="speech-piece"><h2>${esc(x.title)}</h2><span class="small">${esc(x.time)}</span><p class="cue">${esc(x.cue)}</p><p>${esc(x.text)}</p></article>`).join('');
function resetWorkshopScript(){if(!confirm('Dùng lại kịch bản nhập môn? Bản máy chủ chỉ đổi khi bấm Lưu.'))return;scriptBlocks=JSON.parse(JSON.stringify(WORKSHOP.blocks));renderScript();$('scriptStatus').textContent='Kịch bản BẬT, NGHĨ, HỌC. Chưa lưu lên máy chủ.';}


function togglePresentation(){
  const active=document.body.classList.toggle('presenting');
  $('presentationBtn').textContent=active?'Thoát trình chiếu · Esc':'Trình chiếu ↗';
  $('presentationBtn').setAttribute('aria-pressed',String(active));
  if(active){
    $('introJourney').open=true;
    document.documentElement.requestFullscreen?.().catch(()=>{});
  }else if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
}
window.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('presenting'))togglePresentation();});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('presenting'))togglePresentation();});
