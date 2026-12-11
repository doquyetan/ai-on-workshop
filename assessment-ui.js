/* Cached server feedback; never ask the model directly from a polling browser. */
let assessmentRequest=0,assessmentCache=null,assessmentRows=[];
const ASSESSMENT_LABELS={clear:'Đã thể hiện rõ',follow_up:'Cần hỏi thêm',insufficient:'Chưa đủ dữ liệu'};
function demoAssessments(){
  const work=getWorkshopDemo().items;
  const comments=[
    ['Nhận ra giá mới là dự đoán và chọn câu hỏi về trải nghiệm thật.','Chọn hỏi người mua trước khi quảng cáo, có lý do vừa sức.','Tự giải thích nhu cầu bằng tình huống kịp giờ học, không chỉ nhắc đến giá.'],
    ['Muốn hỏi món người mua thường chọn thay vì kết luận khẩu vị.','Chọn hỏi thêm trước khi đổi món, nêu rõ thông tin còn thiếu.','Đã có ví dụ mục tiêu cụ thể; cần nghe nhóm giải thích cách tự kiểm tra việc hiểu bài.'],
    ['Biết mình chưa đủ thông tin và chọn câu hỏi tìm hiểu.','Giữ ý ban đầu với lý do rõ, không đổi chỉ vì AI gợi ý.','Nêu cách đóng tài liệu, tự trả lời và đối chiếu để học chủ động.']
  ];
  return [1,2,3].map(team=>({team_no:team,status:'ready',source_count:3,rubric_version:'journey-v1',is_demo:true,summary:Object.fromEntries(['bat','nghi','hoc'].map((key,i)=>{
    const source=work.find(x=>x.team_no===team&&x.activity_type===['solve','validate','learn'][i]);
    return [key,{status:team===2&&key==='hoc'?'follow_up':'clear',comment:comments[team-1][i],evidence:[{submission_id:source.id,quote:source.chosen_solution.slice(0,160)}],question:['Bạn sẽ hỏi ai để nghe một góc nhìn khác?','Vì sao cách này vừa sức với nhóm?','Đóng gợi ý rồi, bạn kể một ví dụ khác được không?'][i]}];
  }))}));
}
async function loadTeamSummary(code,isDemo){
  const request=++assessmentRequest;
  if(assessmentCache?.code!==code){assessmentRows=[];$('assessmentTable').innerHTML='';$('downloadAssessment').disabled=true;$('assessmentStatus').textContent='Đang tải tổng kết của phòng…';}
  try{
    const response=isDemo?{items:demoAssessments()}:await callApi('list-team-summaries',{code},20000);
    if(request!==assessmentRequest||code!==$('screenRoom').value.trim().toUpperCase())return;
    const rows=Array.isArray(response.items)?response.items:[];
    const signature=JSON.stringify({code,rows,isDemo});
    const pending=rows.some(x=>x.status==='pending'||x.status==='generating');
    const hasErrors=rows.some(x=>x.status==='error');
    $('assessmentStatus').textContent=isDemo?'Nhận xét minh họa soạn sẵn cho dữ liệu demo; không gọi AI.':pending?'AI đang cập nhật nhận xét theo bài nhóm vừa lưu…':hasErrors?'Có nhận xét AI chưa cập nhật được. Bài nhóm vẫn được lưu; xem trạng thái từng nhóm bên dưới.':rows.length?'Nhận xét AI đã cập nhật theo bài đã lưu. Chỉ phản hồi bài làm, không kết luận năng lực sinh viên.':'Chờ nhóm lưu bài. Bảng sẽ tự cập nhật, không cần bấm tạo tổng kết.';
    if(assessmentCache?.signature===signature)return;
    const openKeys=new Set();
    if(assessmentCache?.code===code)for(const el of $('assessmentTable').querySelectorAll('details[data-assessment]'))if(el.open)openKeys.add(el.dataset.assessment);
    assessmentRows=rows;assessmentCache={code,signature};
    $('downloadAssessment').disabled=!rows.some(x=>x.summary);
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
function downloadTeamSummary(){
  const lines=['AI On. Bật tư duy kinh doanh, làm chủ cách học','Phòng: '+$('screenRoom').value,'Tiêu chí: BẬT — hiểu vấn đề; NGHĨ — tự lựa chọn; HỌC — tự giải thích.'];
  if(new URLSearchParams(location.search).get('demo')==='1')lines.push('DEMO: dữ liệu và nhận xét giả lập, không phải AI đánh giá trực tiếp.');
  for(const row of assessmentRows){
    lines.push('\nNHÓM '+row.team_no+' — '+row.source_count+'/3 chặng đã lưu','Trạng thái cập nhật: '+({ready:'Đã cập nhật',pending:'Đang chờ',generating:'Đang tổng kết',error:'Cập nhật gặp lỗi'}[row.status]||'Chưa rõ'));
    for(const [key,title]of [['bat','BẬT'],['nghi','NGHĨ'],['hoc','HỌC']]){const cell=row.summary?.[key];lines.push(title+': '+(cell?ASSESSMENT_LABELS[cell.status]:'Chưa có nhận xét'));if(cell){lines.push(cell.comment);for(const evidence of cell.evidence||[])lines.push('Căn cứ: '+evidence.quote);lines.push('Hỏi thêm: '+cell.question);}}
  }
  downloadText('AI-On-Tong-ket-'+$('screenRoom').value+'.txt',lines.join('\n'));
}
