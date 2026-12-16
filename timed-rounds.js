/* One room, one server clock. Local drafts remain available when disconnected. */
let timedState=null,timedOffset=0,timedRoom='',timedFetching=false,timedSubmitting=false,timedAutoKey='',timedSeenActive='';
function timedNow(){return Date.now()+timedOffset;}
function currentTimedRound(){return timedState?.rounds?.find(r=>r.activity===W.activity);}
function timedOpen(){const r=currentTimedRound();return timedState?.status==='open'&&timedState.active_activity===W.activity&&r?.status==='open'&&Date.parse(r.ends_at)>timedNow();}
function timedCanWork(){if(!timedState?.timed_mode)return true;if(timedOpen()&&!W.evaluated)return true;msg('studentMsg','Chờ người điều phối mở bài hoặc gia hạn. Bài đã nộp vẫn xem lại được.','warning');return false;}
async function syncTimedRound(){
 const room=$('wRoom').value.trim().toUpperCase();if(!room||timedFetching)return;
 timedFetching=true;
 try{
  const state=await callApi('get-workshop-state',{code:room});
  if(room!==$('wRoom').value.trim().toUpperCase())return;
  if(timedRoom!==room){timedAutoKey='';timedSeenActive='';timedState=null;}
  timedRoom=room;timedOffset=Date.parse(state.server_now)-Date.now();timedState=state;
  if(state.timed_mode&&state.active_activity&&state.active_activity!==timedSeenActive&&!W.busy&&!timedSubmitting){saveWorkshopDraft();restoreRound(state.active_activity);wizGo(W.subId?5:3);saveWorkshopDraft();timedSeenActive=state.active_activity;}
  const receipt=state.receipts?.find(r=>r.team_no===Number($('wTeam').value)&&r.activity===W.activity);
  if(receipt){W.evaluated=!receipt.partial;if(receipt.partial&&timedOpen())timedAutoKey='';}
  renderRound();paintTimedRound();
 }catch(e){$('roundClock').textContent='Chưa đồng bộ được giờ phòng. Giữ trang mở; bản nháp vẫn ở thiết bị. '+e.message;}
 finally{timedFetching=false;}
}
function paintTimedRound(){
 if(!timedState)return;
 if(!timedState.timed_mode){$('roundClock').textContent='Phòng đang ở chế độ tự thực hành. Người điều phối có thể mở bài tính giờ.';return;}
 const r=currentTimedRound(),remaining=r?Math.max(0,Math.ceil((Date.parse(r.ends_at)-timedNow())/1000)):0;
 const name=WORKSHOP.stages.find(s=>s.id===W.activity)?.name||'';
 const receipts=timedState.receipts?.filter(x=>x.activity===W.activity)||[];
 $('roundClock').textContent=(timedOpen()?`${name} · ${Math.floor(remaining/60).toString().padStart(2,'0')}:${(remaining%60).toString().padStart(2,'0')} còn lại`:(r?'Đã chốt bài · Chờ cùng nhìn lại trên Sân khấu':'Chờ người điều phối mở BẬT'))+` · ${receipts.length}/10 nhóm đã nộp`;
 $('roundClock').classList.toggle('urgent',!!r&&remaining<=60);
 const locked=!timedOpen()||!!W.evaluated;
 $('btnSend').disabled=locked||!!W.subId||!!W.busy;
 $('btnEval').disabled=locked||!!W.busy||timedSubmitting;
 $('btnEval').textContent=W.evaluated?'Đã nộp bài':'Chốt & nộp bài của nhóm';
 $('wChosen').readOnly=locked;$('evVerify').readOnly=locked;
 for(const id of ['beforeThought','wPrompt','learnTopic'])$(id).readOnly=locked||!!W.subId;
 $('nextRoundBtn').textContent='Chờ người điều phối mở bài tiếp';$('nextRoundBtn').disabled=true;
 for(const [i,b] of [...$('roundTabs').querySelectorAll('button')].entries())b.disabled=!timedState.rounds.some(r=>r.activity===WORKSHOP.stages[i].id);
 const key=timedRoom+'_'+$('wTeam').value+'_'+W.activity+'_'+r?.ends_at;
 if(r&&timedState.active_activity===W.activity&&!timedOpen()&&!W.evaluated&&!timedSubmitting&&!W.busy&&timedAutoKey!==key&&$('beforeThought').value.trim().length>=3){timedAutoKey=key;submitTimedRound(true);}
}
async function submitTimedRound(automatic){
 if(timedSubmitting||W.evaluated)return;
 if(!automatic&&(!timedCanWork()||!validateReflection()))return;
 if($('beforeThought').value.trim().length<3)return;
 timedSubmitting=true;const room=$('wRoom').value.trim().toUpperCase(),activity=W.activity;
 const partial=$('wChosen').value.trim().length<3;
 saveWorkshopDraft();
 try{
  const d=await callApi('submit-round',{code:room,team:Number($('wTeam').value),activity,submission_id:W.subId||null,problem:$('wProblem').value,user_description:$('wUserDesc').value,prompt:buildRoundPrompt(),before:$('beforeThought').value.trim(),after:$('wChosen').value.trim(),question:$('evVerify').value.trim(),partial});
  W.subId=d.submission_id;W.evaluated=!d.partial;saveWorkshopDraft();
  msg('studentMsg',d.partial?'Đã nộp phần đang viết, ghi rõ chưa hoàn tất. Bạn có thể bổ sung nếu được gia hạn.':'Đã nộp bài. Cùng chờ người điều phối mở phần tiếp nhé.','success');
 }catch(e){msg('studentMsg','Chưa nộp được: '+e.message+' Bản nháp vẫn giữ trên thiết bị.','error');}
 finally{timedSubmitting=false;renderRound();paintTimedRound();}
}
async function controlRound(operation,activity){
 const code=$('wRoom').value.trim().toUpperCase();
 if(!code){$('roundHostMsg').textContent='Nhập mã phòng ở phần Vào nhóm bên dưới, hoặc tạo phòng trong Quản lý phòng.';return;}
 if(timedSubmitting)return;
 activity=activity||timedState?.active_activity;
 if(!activity){$('roundHostMsg').textContent='Hãy mở BẬT trước.';return;}
 const buttons=document.querySelectorAll('.host-controls button');buttons.forEach(b=>b.disabled=true);
 try{
  await callApi('control-round',{code,pin:$('roundPin').value||$('pin').value,operation,activity,minutes:operation==='extend'?3:Number($('roundMinutes').value)});
  await syncTimedRound();$('roundHostMsg').textContent=operation==='end'?'Đã chốt. Các thiết bị đang nộp phần đã viết; Sân khấu sẽ cập nhật khi nhận bài.':'Đã đồng bộ bài và giờ cho cả phòng.';
  if(operation==='end'){$('screenRoom').value=code;showTab('screen');}
 }catch(e){$('roundHostMsg').textContent=e.message;}
 finally{buttons.forEach(b=>b.disabled=false);}
}
for(const id of ['wRoom','wTeam'])$(id).addEventListener('change',()=>{timedState=null;timedAutoKey='';timedSeenActive='';syncTimedRound();});
const originalRoundRender=renderRound;
renderRound=function(){originalRoundRender();if(timedState?.timed_mode)paintTimedRound();};
const originalChooseRound=chooseRound;
chooseRound=function(id){if(timedState?.timed_mode){if(timedState.rounds.some(r=>r.activity===id)){saveWorkshopDraft();restoreRound(id);}return;}originalChooseRound(id);};
const originalAdvanceRound=advanceRound;
advanceRound=function(){if(timedState?.timed_mode){msg('studentMsg','Nhóm đã nộp. Chờ người điều phối mở bài tiếp nhé.');return;}originalAdvanceRound();};
setInterval(syncTimedRound,4000);setInterval(paintTimedRound,1000);syncTimedRound();
