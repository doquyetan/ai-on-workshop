/* Cached server feedback; never ask the model directly from a polling browser. */
let assessmentRequest=0,assessmentCache=null,assessmentRows=[];
const ASSESSMENT_LABELS={clear:'Đã thể hiện rõ',follow_up:'Cần hỏi thêm',insufficient:'Chưa đủ dữ liệu'};
async function loadTeamSummary(code){
  const request=++assessmentRequest;
  if(assessmentCache?.code!==code){assessmentRows=[];$('assessmentTable').innerHTML='';$('downloadAssessment').disabled=true;$('assessmentStatus').textContent='Đang tải tổng kết của phòng…';}
  try{
    if(!teacherPin){$('assessmentStatus').textContent='Nhập mã điều phối ở Quản lý phòng để xem đánh giá.';return;}
    const response=await callApi('list-team-summaries',{code,pin:teacherPin},20000);
    if(request!==assessmentRequest||code!==$('screenRoom').value.trim().toUpperCase())return;
    const rows=Array.isArray(response.items)?response.items:[];
    const signature=JSON.stringify({code,rows});
    const pending=rows.some(x=>x.status==='pending'||x.status==='generating');
    const hasErrors=rows.some(x=>x.status==='error');
    $('assessmentStatus').textContent=pending?'AI đang cập nhật nhận xét theo bài nhóm vừa lưu…':hasErrors?'Có nhận xét AI chưa cập nhật được. Bài nhóm vẫn được lưu; xem trạng thái từng nhóm bên dưới.':rows.length?'Nhận xét AI đã cập nhật theo bài đã lưu. Chỉ phản hồi bài làm, không kết luận năng lực sinh viên.':'Chờ nhóm lưu bài. Bảng sẽ tự cập nhật, không cần bấm tạo tổng kết.';
    if(assessmentCache?.signature===signature)return;
    const openKeys=new Set();
    if(assessmentCache?.code===code)for(const el of $('assessmentTable').querySelectorAll('details[data-assessment]'))if(el.open)openKeys.add(el.dataset.assessment);
    assessmentRows=rows;assessmentCache={code,signature};
    $('downloadAssessment').disabled=!rows.some(x=>x.summary);
    $('judgeRank').innerHTML=judgeHint(rows);
    $('assessmentTable').innerHTML=rows.length?`<table class="assessment"><caption class="small">Tiêu chí hiện hành: BẬT — hiểu vấn đề; NGHĨ — tự lựa chọn; HỌC — tự giải thích.</caption><thead><tr><th scope="col">Nhóm</th><th scope="col">BẬT<br>Hiểu vấn đề</th><th scope="col">NGHĨ<br>Tự lựa chọn</th><th scope="col">HỌC<br>Tự giải thích</th><th scope="col">Câu hỏi dẫn tiếp</th></tr></thead><tbody>${rows.map(row=>{
      const processing=row.status==='pending'||row.status==='generating';
      const cells=['bat','nghi','hoc'].map(key=>{
        const cell=row.summary?.[key];
        if(!cell)return `<td><span class="assessment-badge insufficient">${processing?'Đang tổng kết':row.status==='error'?'Tạm chưa có nhận xét':'Chưa đủ dữ liệu'}</span><p>${row.status==='error'?'Bài nhóm vẫn được lưu. '+(row.attempts<3?'Hệ thống sẽ thử lại.':'Chưa tạo được nhận xét sau các lần thử.'):processing?'AI đang đọc bài đã lưu.':'Nhóm chưa lưu nội dung chặng này.'}</p></td>`;
        const status=ASSESSMENT_LABELS[cell.status]?cell.status:'insufficient';const disclosure=`${row.team_no}-${key}`;
        return `<td><span class="assessment-badge ${status}">${ASSESSMENT_LABELS[status]}</span><p>${esc(cell.comment)}</p>${cell.evidence?.length?`<details data-assessment="${disclosure}"${openKeys.has(disclosure)?' open':''}><summary>Căn cứ từ bài nhóm</summary>${cell.evidence.map(e=>`<blockquote>“${esc(e.quote)}”</blockquote>`).join('')}</details>`:''}${cell.question?`<p class="small">Hỏi thêm: ${esc(cell.question)}</p>`:''}</td>`;
      }).join('');
      const question=['bat','nghi','hoc'].map(k=>row.summary?.[k]).find(x=>x?.status==='follow_up')?.question||row.summary?.hoc?.question||row.summary?.bat?.question||'Chờ nhận xét từ bài nhóm.';
      return `<tr><th scope="row">Nhóm ${row.team_no}<small>${row.source_count}/3 chặng đã lưu</small>${processing?'<small>Đang cập nhật</small>':row.status==='error'?'<small>Cập nhật AI gặp lỗi</small>':''}</th>${cells}<td>${esc(question)}${(processing||row.status==='error')&&row.summary?'<p class="small">Đang hiển thị nhận xét của bản trước.</p>':''}</td></tr>`;
    }).join('')}</tbody></table>`:'<p class="muted">Chưa có bài đã lưu để tổng kết.</p>';
  }catch{
    if(request!==assessmentRequest||code!==$('screenRoom').value.trim().toUpperCase())return;
    $('assessmentStatus').textContent='Chưa tải được bảng tổng kết. Bài nhóm vẫn được giữ; hệ thống sẽ thử lại.';
    if(assessmentCache?.code!==code){$('assessmentTable').innerHTML='';assessmentRows=[];$('downloadAssessment').disabled=true;}
  }
}
/* Xếp hạng sao cho người điều phối: mỗi tiêu chí "clear" = 1 sao, tối đa 3 sao. Không hiển thị cho sinh viên. */
function judgeHint(rows){
  const ready=rows.filter(r=>r.summary&&['bat','nghi','hoc'].every(k=>r.summary[k]));
  if(!ready.length)return '';
  const score=r=>['bat','nghi','hoc'].reduce((s,k)=>s+(r.summary[k].status==='clear'?1:0),0);
  const ranked=ready.map(r=>({team:r.team_no,stars:score(r),detail:['bat','nghi','hoc'].map(k=>r.summary[k].status)})).sort((a,b)=>b.stars-a.stars);
  const maxStars=ranked[0].stars;
  const starHtml=(n)=>'★'.repeat(n)+'<span style="opacity:.2">★</span>'.repeat(3-n);
  const stageIcon=(s)=>s==='clear'?'<span style="color:#236548" title="Rõ">✔</span>':'<span style="color:#805e1b" title="Chưa đủ">–</span>';
  const labels=['BẬT','NGHĨ','HỌC'];
  let html='<div class="judge-ranking">';
  html+='<p class="judge-title">Xếp hạng nhóm <span class="judge-note">Gợi ý · Người điều phối quyết định</span></p>';
  for(const r of ranked){
    const isBest=r.stars===maxStars&&maxStars>0;
    html+=`<div class="judge-row${isBest?' judge-best':''}">`;
    html+=`<span class="judge-team">Nhóm ${r.team}</span>`;
    html+=`<span class="judge-stars" style="color:${r.stars>=3?'#236548':r.stars>=2?'#805e1b':'#596074'}">${starHtml(r.stars)}</span>`;
    html+=`<span class="judge-detail">${r.detail.map((s,i)=>stageIcon(s)+labels[i]).join(' ')}</span>`;
    if(isBest)html+='<span class="judge-badge">Gợi ý trao giải</span>';
    html+='</div>';
  }
  html+='</div>';
  return html;
}
let judgeTimer=null;
function startJudge(){
  stopJudge();
  if(!teacherRoom){$('assessmentStatus').textContent='Tạo phòng trước để xem đánh giá.';return;}
  $('screenRoom').value=teacherRoom;
  void loadTeamSummary(teacherRoom);
  judgeTimer=setInterval(()=>loadTeamSummary(teacherRoom),6000);
}
function stopJudge(){if(judgeTimer){clearInterval(judgeTimer);judgeTimer=null;}}
function downloadTeamSummary(){
  const lines=['AI On. Bật tư duy kinh doanh, làm chủ cách học','Phòng: '+$('screenRoom').value,'Tiêu chí: BẬT — hiểu vấn đề; NGHĨ — tự lựa chọn; HỌC — tự giải thích.'];
  for(const row of assessmentRows){
    lines.push('\nNHÓM '+row.team_no+' — '+row.source_count+'/3 chặng đã lưu','Trạng thái cập nhật: '+({ready:'Đã cập nhật',pending:'Đang chờ',generating:'Đang tổng kết',error:'Cập nhật gặp lỗi'}[row.status]||'Chưa rõ'));
    const stars=['bat','nghi','hoc'].reduce((s,k)=>s+(row.summary?.[k]?.status==='clear'?1:0),0);
    lines.push('Số sao: '+'★'.repeat(stars)+'☆'.repeat(3-stars)+' ('+stars+'/3)');
    for(const [key,title]of [['bat','BẬT'],['nghi','NGHĨ'],['hoc','HỌC']]){const cell=row.summary?.[key];lines.push(title+': '+(cell?ASSESSMENT_LABELS[cell.status]:'Chưa có nhận xét'));if(cell){lines.push(cell.comment);for(const evidence of cell.evidence||[])lines.push('Căn cứ: '+evidence.quote);lines.push('Hỏi thêm: '+cell.question);}}
  }
  downloadText('AI-On-Tong-ket-'+$('screenRoom').value+'.txt',lines.join('\n'));
}
