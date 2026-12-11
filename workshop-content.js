/* Nội dung chương trình dùng chung cho webapp và bản lời dẫn. */
const WORKSHOP = {
  version: 'discussion-v1',
  title: 'AI On. Bật tư duy kinh doanh, làm chủ cách học',
  premise: 'Ngân sách thử nghiệm giả lập 1 triệu đồng · 7 ngày · Một vấn đề sinh viên thực sự gặp. Không yêu cầu bỏ tiền thật.',
  roles: ['Điều phối', 'Vận hành AI', 'Góc nhìn khách hàng', 'Phản biện', 'Ghi nhận bằng chứng', 'Trình bày'],
  criteria: [
    ['Hiểu vấn đề', 'Ai gặp khó khăn gì, vào lúc nào? Có trải nghiệm cụ thể nào?'],
    ['Nhìn quan hệ hệ thống', 'Một quyết định tác động đến khách hàng, chi phí, thời gian và chất lượng ra sao? Chỉ ra một đánh đổi.'],
    ['Làm chủ AI', 'Nhóm chọn, sửa hoặc bác bỏ gợi ý nào? Vì sao?'],
    ['Bằng chứng và giả định', 'Đã biết gì từ quan sát hoặc trao đổi? Điều gì vẫn chỉ là dự đoán?'],
    ['Thử và học', 'Ai thử việc gì trong 7 ngày, dùng nguồn lực nào, đo gì và khi nào đổi hướng?']
  ],
  stages: [
    {id:'solve', name:'Lượt 1 · AI cùng nghĩ', minute:'40–60 phút', task:'Trước khi mở AI: ghi vấn đề, khách hàng và lựa chọn ban đầu. Sau khi đọc: chọn một phương án và bác bỏ một gợi ý có lý do.', prompt:'Đề xuất tối đa 3 cách thử nhỏ cho vấn đề của nhóm trong 7 ngày, ngân sách giả lập tối đa 1 triệu đồng. So sánh giá trị cho khách hàng, chi phí và thời gian. Nêu giả định cần kiểm chứng, không bịa số liệu thị trường.', choice:'Nhóm ban đầu nghĩ gì? Giờ chọn gì? Bác bỏ gợi ý nào và vì sao?'},
    {id:'validate', name:'Lượt 2 · Phản biện và bẻ lái', minute:'85–105 phút', task:'Giữ nguyên vấn đề. Bổ sung điều nghe được khi phỏng vấn chéo và chọn một biến cố. Nói rõ quan hệ đánh đổi trước khi hỏi AI.', prompt:'Phản biện phương án nhóm đã chọn dựa trên ghi chép phỏng vấn và biến cố bên dưới. Đề xuất 2 cách điều chỉnh; chỉ ra đánh đổi giữa chi phí, giá trị khách hàng và khả năng thực hiện. Thiết kế một thử nghiệm trong 7 ngày, có chỉ số và ngưỡng tiếp tục/đổi hướng do nhóm cân nhắc.', choice:'Trước → Sau: quyết định thay đổi thế nào? Dữ kiện hay giả định nào khiến nhóm đổi ý?'},
    {id:'learn', name:'Lượt 3 · Học rồi tự giải thích', minute:'105–120 phút', task:'Chọn một khái niệm cần để quyết định tốt hơn. Giữ bài toán gốc làm bối cảnh, thử trả lời trước; sau đó dùng AI và tự giải thích lại, không nhìn đáp án.', prompt:'Giải thích khái niệm nhóm chọn bằng chính bài toán trong bối cảnh. Cho một ví dụ tính toán hoặc tình huống cụ thể, ghi rõ số liệu giả lập. Đặt 2 câu hỏi vận dụng và CHƯA đưa đáp án; gợi ý cách tự kiểm tra bằng tài liệu môn học.', choice:'Tắt phần trả lời AI: giải thích khái niệm bằng lời nhóm và trả lời một câu vận dụng. Điều gì cần học lại?'}
  ],
  blocks: [
    {title:'Chuẩn bị trước giờ bắt đầu',time:'Trước chương trình',color:'#65758b',steps:'Quy mô dự kiến: 30 sinh viên, 5 nhóm, 150 phút. Điều chỉnh cách chia nhóm theo thực tế.\nThử kết nối, tạo phòng mới, chiếu QR Bàn nhóm. Không dùng lượt hỏi thật để thử trong phòng chính.\nMỗi nhóm một thiết bị gửi AI, một người ghi; những người còn lại đọc, hỏi và phản biện. Chuẩn bị giấy nếu mạng lỗi.\nGiải thưởng: Câu hỏi sắc nhất · Cú đổi ý thuyết phục nhất · Thử nghiệm đáng làm nhất. Không lấy điểm AI để trao giải.'},
    {title:'Bắt sóng: AI trong đời sống của bạn',time:'0–12 phút',color:'#2563eb',steps:'Chiếu Sân chơi, chặng Bắt sóng. Nêu đúng chủ đề chương trình.\n2 phút: mỗi người nghĩ một lần dùng AI có ích hoặc khiến mình nghi ngờ.\n4 phút: kể cho người bên cạnh. Mời 3 người chia sẻ, mỗi người khoảng 45 giây; hỏi tiếp từ chính câu chuyện.\nThống nhất: ai cũng có quyền chưa biết, phản biện và đổi ý. Không yêu cầu kể dữ liệu riêng tư.'},
    {title:'Chọn phe: bạn đặt cược vào điều gì?',time:'12–25 phút',color:'#2563eb',steps:'Chiếu hai phương án A/B trong Sân chơi. Cho 1 phút suy nghĩ rồi giơ tay chọn hoặc đứng về hai phía nếu không gian cho phép.\nMời mỗi phe 2 lý do. Chưa phán đáp án. Hỏi: Điều gì phải đúng để phương án này đáng làm?\nBấm mở dữ kiện giả lập. Cho chọn lại, mời 2 người giải thích vì sao giữ/đổi lựa chọn.\nChốt: câu hỏi rõ giúp nghĩ rõ; quyết định còn cần bằng chứng. Đây là tình huống giả lập, chưa có phương án thắng chắc.'},
    {title:'Chưa mở AI: hiểu vấn đề trước',time:'25–40 phút',color:'#087e5b',steps:'Chia 5 nhóm, mỗi nhóm 6 vai trong Bàn nhóm. Chọn một vấn đề sinh viên thực sự từng gặp.\n5 phút ghi: ai gặp, lúc nào, cách họ đang xử lý. 3 phút chọn một hướng ban đầu và điều có thể khiến nhóm đổi ý.\nNhập phần ghi chép trước AI trong Bàn nhóm, chưa gửi AI.\nĐi từng bàn hỏi: Điều này bạn biết thật hay đang đoán? Đừng trả lời thay nhóm.'},
    {title:'Lượt 1: AI cùng nghĩ',time:'40–60 phút',color:'#087e5b',steps:'Mở Bàn nhóm → Lượt 1. Đặt timer 12 phút để viết, hỏi AI và đọc kết quả.\nNhóm chọn một phương án, bác bỏ một gợi ý có lý do. Hoàn thành bốn ô phản tư rồi lưu.\n8 phút cuối: mời 2 nhóm nêu gợi ý mình không chọn; mở Sân khấu xem quyết định.\nNhắc: 3 lượt cho toàn nhóm, mỗi chặng dùng một lượt. Đừng gửi lại chỉ để lấy câu trả lời đẹp hơn.'},
    {title:'Đổi ghế khách hàng',time:'60–75 phút',color:'#b47300',steps:'Ghép vòng: nhóm 1 hỏi 2, 2 hỏi 3, 3 hỏi 4, 4 hỏi 5, 5 hỏi 1.\nChia đôi mỗi nhóm: 3 người đi hỏi, 3 người ở lại trả lời. Hai nửa cùng làm trong 7 phút; 5 phút về nhóm đối chiếu; 3 phút chốt.\nHỏi: Lần gần nhất bạn gặp việc này? Bạn đã xử lý thế nào? Điều gì bất tiện nhất? Tránh hỏi dẫn dắt kiểu Bạn có thích ý tưởng của mình không?\nGhi quan sát và điều chưa biết vào ô ghi chép chặng 2. Một vài bạn cùng lớp chưa đại diện cho toàn thị trường.'},
    {title:'Nghỉ giải lao và đổi vai',time:'75–85 phút',color:'#65758b',steps:'Nghỉ 10 phút. Người vận hành AI và người trình bày đổi vai với thành viên khác.\nĐiều phối xem nhóm nào chưa lưu lượt 1; hỗ trợ thao tác, không đọc thay nội dung.'},
    {title:'Lượt 2: phản biện và bẻ lái',time:'85–105 phút',color:'#d97706',steps:'Mỗi nhóm chọn một thẻ biến cố trong Bàn nhóm: ngân sách giảm một nửa; có đối thủ miễn phí; khách hàng không muốn trả tiền.\n5 phút thảo luận trước AI: điều gì bị ảnh hưởng, đánh đổi là gì? 8 phút dùng lượt 2 và đọc.\n7 phút ghi quyết định Trước → Sau, giả định còn yếu và một thử nghiệm 7 ngày. Lưu đánh giá.\nHỏi: Nếu tăng số đơn, khối lượng việc và chất lượng giao hàng thay đổi thế nào? Nhóm có thể giữ quyết định cũ nếu lý do đủ rõ.'},
    {title:'Lượt 3: bật cách học',time:'105–120 phút',color:'#7c3aed',steps:'Chọn một khái niệm cần cho bài toán, ví dụ điểm hòa vốn, chi phí cơ hội hoặc phân khúc khách hàng.\n3 phút tự giải thích trước AI. Dùng lượt 3 yêu cầu ví dụ và câu hỏi vận dụng, chưa lấy đáp án.\nĐóng phần trả lời AI: mỗi người giải thích 30 giây cho người bên cạnh; nhóm trả lời một câu vận dụng.\nLưu phần tự giải thích và điều cần học lại. Kiểm tra khái niệm với giáo trình hoặc tài liệu môn học.'},
    {title:'Sàn quyết định',time:'120–140 phút',color:'#2563eb',steps:'Chiếu Sân khấu. Mỗi nhóm 2 phút trình bày + 1 phút nhận một câu hỏi; tổng 15 phút.\nMẫu trình bày: vấn đề → lựa chọn trước/sau → điều học được → thử nghiệm 7 ngày và ngưỡng đổi hướng.\n5 phút cuối: mỗi người chọn thử nghiệm muốn tham gia và nói lý do; ghi nhận bằng giơ tay hoặc giấy.\nDùng 5 tiêu chí trong Sân chơi để phản hồi. Trao 3 giải theo bằng chứng trong bài, không công bố bảng xếp hạng năng lực cá nhân.'},
    {title:'Mang gì về và muốn đi tiếp đâu?',time:'140–150 phút',color:'#b42318',steps:'3 phút: mỗi người ghi Phiếu ra về trên thiết bị của mình hoặc giấy: điều đổi ý, việc sẽ thử, chủ đề muốn trao đổi tiếp. Phiếu trong app lưu riêng trên thiết bị, không tự gửi lên màn hình chung.\nMời 3 chia sẻ ngắn. Bình chọn bằng giơ tay các chủ đề: kiểm chứng ý tưởng; marketing; học và làm việc nhóm với AI.\nChốt: hiểu vấn đề, kiểm tra giả định, tự giải thích lại. Cảm ơn và thông báo cách chia sẻ tài liệu nếu đã có.\nTải bản tổng hợp, sau đó đóng phòng. Không hứa lịch hoặc kênh liên hệ chưa thống nhất.'},
    {title:'Nếu có sự cố hoặc nhóm im lặng',time:'Dùng khi cần',color:'#65758b',steps:'Mạng/API lỗi: chuyển sang giấy; dùng 3 phương án do nhóm tự nghĩ để phản biện, giữ nguyên mục tiêu và thời lượng. Không giả vờ đó là kết quả AI.\nNhóm im lặng: cho viết cá nhân 60 giây, trao đổi cặp rồi mới mời chia sẻ; không ép phát biểu trước cả phòng.\nNhóm xong sớm: yêu cầu nêu một tác dụng phụ hoặc điều kiện khiến quyết định thất bại.\nChậm tiến độ: giảm số chia sẻ tự do, giữ thời gian tự giải thích và mỗi nhóm ít nhất một lượt trình bày.'}
  ],
  speech: [
    {title:'Mở đầu — Bắt sóng',time:'0–12 phút',cue:'Chiếu Sân chơi. Mỉm cười, dừng vài giây sau mỗi câu hỏi. Không đọc phần chỉ dẫn trong ngoặc.',text:`Chào các bạn. Chủ đề chúng ta cùng trao đổi hôm nay là “AI On. Bật tư duy kinh doanh, làm chủ cách học”.

Tôi muốn bắt đầu bằng chuyện của các bạn. Trong thời gian gần đây, ai đã dùng AI để học, làm bài, tìm ý tưởng hoặc giải quyết một việc nào đó? Các bạn có thể giơ tay nhé.

Và có ai từng đọc một câu trả lời rất trôi chảy, nhưng nghĩ: “Nghe có vẻ đúng, mà mình vẫn chưa tin”? Tôi muốn nghe cả những trải nghiệm như vậy.

Bây giờ mỗi người dành một chút thời gian nhớ lại một lần cụ thể. Sau đó kể cho người bên cạnh: bạn cần làm gì, AI giúp được gì, và phần nào bạn vẫn phải tự làm. Mỗi người đều có lượt kể.

[Cho trao đổi cặp đôi, sau đó mời ba người.]

Cảm ơn bạn. Khi ấy, bạn dựa vào đâu để biết câu trả lời có dùng được? Nếu làm lại, bạn sẽ hỏi thêm điều gì?

Hôm nay, chúng ta sẽ cùng thử một bài toán, tranh luận và xem cách nghĩ của mình thay đổi ra sao. Các bạn không cần biết nhiều về AI từ trước. Chưa biết thì hỏi, chưa đồng ý thì phản biện, có thêm thông tin thì đổi ý. Tôi cũng sẽ hỏi cùng các bạn.

Điều tôi mong là cuối buổi, mỗi người có thể nói rõ hơn: mình đang giải quyết vấn đề gì, vì sao mình chọn cách này, và mình cần học thêm điều gì để làm tốt hơn.`},
    {title:'Chọn phe — Quyết định khi chưa đủ thông tin',time:'12–25 phút',cue:'Chiếu tình huống A/B, chưa mở dữ kiện bổ sung. Mời lý do từ cả hai phe.',text:`Giả sử chúng ta đang cân nhắc hai hướng. A: bán phần ăn sáng đặt trước, giao tại một điểm gần trường. B: kết nối sinh viên mua bán sách và đồ dùng đã qua sử dụng.

Cùng ngân sách thử nghiệm giả lập một triệu đồng và bảy ngày, các bạn muốn thử hướng nào? Cho mình một phút suy nghĩ. Chọn A, B, hoặc chưa đủ thông tin đều được, nhưng hãy nói điều bạn cần biết.

Tôi muốn nghe một lý do từ phía A. Bên B thì sao? Bạn nào chưa chọn, bạn đang thiếu thông tin gì?

[Mời thêm lý do, không khen một phương án là đáp án đúng.]

Bây giờ có thêm dữ kiện trong tình huống giả lập: với phương án A, chi phí giao nhận chưa được tính, và nhóm chỉ có thể giao vào một khung giờ. Với phương án B, nhiều người nói thích nhưng chưa có ai đồng ý đăng món đồ đầu tiên.

Ai muốn thay đổi lựa chọn? Ai vẫn giữ lựa chọn cũ? Tôi quan tâm nhất đến lý do của các bạn.

Một ý tưởng có thể nghe rất hấp dẫn khi ta chưa nhìn thấy phần khó. Câu hỏi rõ giúp mình nghĩ rõ hơn. Để quyết định, mình còn cần phân biệt điều đã biết với điều đang đoán. Chúng ta sẽ thử làm việc đó trong phần tiếp theo.`},
    {title:'Lập nhóm — Hiểu vấn đề trước khi hỏi AI',time:'25–40 phút',cue:'Chia năm nhóm. Chiếu đề bài và sáu vai. Hướng dẫn mở Bàn nhóm, ghi trước AI.',text:`Mỗi nhóm hãy chọn một vấn đề mà sinh viên thực sự gặp. Có thể là bữa ăn, đồ dùng cũ, học nhóm, việc làm thêm hoặc chuyện của câu lạc bộ. Chọn điều có người trong nhóm từng trải qua sẽ dễ bắt đầu hơn.

Đề bài chung là: với ngân sách thử nghiệm giả lập tối đa một triệu đồng và bảy ngày, các bạn sẽ thử điều gì để biết người khác có thực sự cần giải pháp của mình? Đây là bài tập tình huống, các bạn không phải bỏ tiền thật.

Trong nhóm, chúng ta cần người điều phối, người thao tác AI, người giữ góc nhìn khách hàng, người phản biện, người ghi bằng chứng và người trình bày. Sau giờ nghỉ mình đổi vai. Người cầm điện thoại không cần làm hết; cả nhóm mới là người quyết định.

Trước mắt chưa mở AI. Hãy ghi ba điều: ai gặp vấn đề, họ gặp trong hoàn cảnh nào, và hiện giờ họ đang xử lý ra sao. Tiếp đó ghi một hướng mà nhóm muốn thử, cùng một điều có thể khiến nhóm đổi ý.

[Đi từng nhóm.]

Bạn có thể kể một lần cụ thể không? Điều này bạn đã quan sát hay mới dự đoán? Nếu tôi là người đang gặp vấn đề ấy, tại sao tôi lại thay đổi cách làm hiện tại?

Mình chưa cần một ý tưởng hoành tráng. Mình cần một vấn đề đủ rõ để bắt đầu hỏi và thử.`},
    {title:'Lượt 1 — AI cùng nghĩ, nhóm tự chọn',time:'40–60 phút',cue:'Mỗi nhóm dùng một lượt. Đặt timer 12 phút, dành tám phút cuối cho lưu và chia sẻ.',text:`Bây giờ các bạn có thể mở lượt một: AI cùng nghĩ. Hãy đưa vào những gì nhóm vừa ghi, kể cả điều còn chưa chắc. Có khung gợi ý trong app, các bạn chỉnh cho đúng vấn đề của mình rồi mới gửi.

Mỗi nhóm có tổng cộng ba lượt AI cho ba chặng. Lượt đầu này dùng để mở rộng phương án. Đừng vội gửi lại vì câu trả lời chưa đẹp; hãy đọc và tìm xem phần nào đáng dùng, phần nào không phù hợp.

Sau khi đọc, tôi muốn nhóm chọn một phương án và bác bỏ ít nhất một gợi ý có lý do. Nếu không đồng ý với cả ba phương án, nhóm có thể đề xuất phương án riêng.

Khi thảo luận, các bạn thử hỏi: có ích cho ai, tốn nguồn lực gì, và điều gì phải đúng thì cách này mới hiệu quả?

[Nhắc còn ba phút. Mời hoàn thành và lưu bốn ô phản tư.]

Tôi muốn nghe một nhóm kể gợi ý mình đã không chọn. Vì sao? Nếu điều kiện thay đổi, liệu các bạn có cân nhắc lại không?

Phần đáng chú ý ở đây là lý do của nhóm. AI có thể đưa nhiều phương án; các bạn là người cân nhắc xem phương án nào phù hợp với hoàn cảnh.`},
    {title:'Đổi ghế khách hàng — Nghe chuyện thật',time:'60–75 phút',cue:'Ghép vòng 1→2→3→4→5→1. Mỗi nhóm ba người đi hỏi và ba người ở lại trả lời. Bảy phút trao đổi, năm phút tổng hợp, ba phút chốt.',text:`Chúng ta vừa nghe AI. Bây giờ hãy nghe người thật.

Mỗi nhóm chia đôi. Ba người đi hỏi nhóm kế tiếp theo vòng trên màn hình; ba người ở lại trả lời nhóm đến hỏi. Người trả lời cứ kể trải nghiệm của mình, không cần đóng vai một khách hàng tưởng tượng để chiều lòng nhóm bạn.

Các bạn có thể hỏi: lần gần nhất bạn gặp chuyện này là khi nào? Lúc đó bạn làm gì? Phần nào khiến bạn thấy bất tiện nhất? Bạn đã phải bỏ ra thời gian hay tiền bạc thế nào?

Hạn chế bắt đầu bằng “Bạn có thích ý tưởng này không?”. Một lời khen có thể làm mình vui, nhưng câu chuyện người ta đã làm gì sẽ giúp mình hiểu vấn đề cụ thể hơn.

Không cần ghi tên hay thông tin riêng tư. Chỉ ghi điều liên quan đến bài toán.

[Sau bảy phút, mời trở lại nhóm.]

Điều gì khác với dự đoán ban đầu? Có câu nào khiến nhóm thấy cần nghĩ lại? Ghi đúng điều đã nghe và tách riêng suy luận của nhóm. Vài cuộc trao đổi với bạn cùng lớp mới là tín hiệu ban đầu, mình chưa dùng nó để kết luận cho cả thị trường.`},
    {title:'Nghỉ giải lao',time:'75–85 phút',cue:'Cho nghỉ đủ 10 phút. Nhắc đổi vai khi quay lại.',text:`Chúng ta nghỉ mười phút nhé. Khi quay lại, người thao tác AI và người trình bày hãy đổi vai với một bạn khác. Trong giờ nghỉ, nếu muốn, các bạn có thể nghĩ một câu: thông tin nào vừa khiến mình ngạc nhiên nhất? Lát nữa chúng ta sẽ dùng nó để xem lại lựa chọn của nhóm.`},
    {title:'Lượt 2 — Bẻ lái có lý do',time:'85–105 phút',cue:'Chọn thẻ biến cố. Năm phút tự bàn, tám phút AI, bảy phút ghi và lưu.',text:`Chào các bạn quay lại. Trong kinh doanh, điều kiện thường không đứng yên. Bây giờ mỗi nhóm chọn một biến cố trong app: ngân sách giảm một nửa, xuất hiện đối thủ miễn phí, hoặc người được hỏi chưa muốn trả tiền.

Trước khi gửi AI, hãy dành năm phút tự bàn: biến cố này ảnh hưởng đến phần nào trong cách làm của mình? Nếu giảm giá, tiền còn lại cho mỗi đơn thay đổi ra sao? Nếu có thêm khách, nhóm có đủ thời gian phục vụ mà giữ chất lượng không?

Đó là lúc mình nhìn các phần liên quan đến nhau. Một thay đổi có thể đem lại lợi ích ở chỗ này và tạo áp lực ở chỗ khác.

Đưa cả ghi chép phỏng vấn và biến cố vào lượt hai. Nhờ AI phản biện và đề xuất cách điều chỉnh, rồi nhóm tự chọn.

Đổi ý là một lựa chọn; giữ cách cũ cũng được nếu lý do đủ rõ. Hãy ghi theo mẫu: trước đây chúng tôi chọn gì, bây giờ chọn gì, vì điều gì.

Sau cùng, chọn một thử nghiệm nhỏ trong bảy ngày. Ai làm? Dùng bao nhiêu nguồn lực? Quan sát hay đo điều gì? Đến mức nào thì tiếp tục, đến mức nào thì đổi hướng? Các con số ở đây là ngưỡng nhóm đề xuất để thử, chưa phải dữ kiện thị trường.

[Đi từng nhóm.]

Nếu kết quả không như mong đợi, nhóm sẽ học được gì? Có cách nào kiểm tra giả định quan trọng ấy rẻ hơn hoặc sớm hơn không?`},
    {title:'Lượt 3 — Làm chủ cách học',time:'105–120 phút',cue:'Ba phút tự giải thích. Dùng AI rồi đóng phần trả lời để tự nói lại và trả lời câu vận dụng.',text:`Đến đây, có thể các bạn đã gặp một khái niệm mà mình cần hiểu rõ hơn để quyết định: điểm hòa vốn, chi phí cơ hội, phân khúc khách hàng, hoặc một khái niệm khác.

Mỗi nhóm chọn một khái niệm liên quan trực tiếp đến bài toán. Trước khi hỏi AI, thử giải thích bằng lời mình: tôi nghĩ khái niệm này nghĩa là gì và nó giúp mình quyết định điều gì?

Dùng lượt ba để nhờ AI giải thích bằng ví dụ của nhóm và đặt hai câu hỏi vận dụng, chưa đưa đáp án. Số liệu minh họa phải được hiểu là giả lập.

Sau khi đọc, hãy đóng phần trả lời AI. Mỗi người có ba mươi giây nói lại cho người bên cạnh, dùng cách diễn đạt của mình. Sau đó cả nhóm chọn một câu vận dụng để trả lời.

Nếu thấy bí, rất tốt, mình vừa tìm được chỗ cần học tiếp. Ghi chỗ đó lại. Nếu thấy hiểu rồi, hãy thử đổi số liệu hoặc đổi tình huống xem mình còn giải thích được không. Với khái niệm của môn học, các bạn nên đối chiếu thêm giáo trình và tài liệu được giảng viên sử dụng.

Đọc một lời giải có thể tạo cảm giác quen. Tự giải thích và làm một tình huống mới sẽ giúp mình kiểm tra xem đã hiểu đến đâu. Đó là điều tôi muốn các bạn mang sang những môn học khác.`},
    {title:'Sàn quyết định — Chia sẻ và phản biện',time:'120–140 phút',cue:'Năm nhóm, mỗi nhóm hai phút trình bày và một phút nhận câu hỏi. Năm phút cuối bình chọn và ghi nhận.',text:`Bây giờ chúng ta nghe quyết định của từng nhóm. Mỗi nhóm có hai phút, theo bốn ý: vấn đề của ai, lựa chọn trước và sau, điều nhóm vừa học, và thử nghiệm bảy ngày.

Nhóm nghe có một phút đặt một câu hỏi. Câu hỏi nên giúp nhóm bạn nhìn rõ hơn một giả định, một đánh đổi hoặc cách kiểm chứng. Mình phản biện phương án và lý do, tôn trọng người trình bày.

[Mời lần lượt năm nhóm, nhắc thời gian công bằng.]

Bạn nào muốn tham gia thử nghiệm của một nhóm? Hãy chọn và nói một lý do cụ thể. Các bạn có thể chọn vì vấn đề gần mình, vì cách thử rõ, hoặc vì muốn kiểm tra một điều còn chưa chắc.

Hôm nay tôi muốn ghi nhận ba điều: một câu hỏi sắc làm cả nhóm nghĩ lại; một cú đổi ý có căn cứ; và một thử nghiệm đáng làm vì giúp học được điều quan trọng với nguồn lực nhỏ.

[Nêu tên nhóm hoặc câu hỏi thực tế vừa quan sát, giải thích lý do trao từng giải. Không đọc trước tên người thắng.]

Điều đáng giữ lại là cách các bạn làm rõ vấn đề, cân nhắc tác động, phản biện AI, phân biệt bằng chứng với giả định và thiết kế bước thử tiếp theo.`},
    {title:'Kết thúc — Mang một việc nhỏ về làm',time:'140–150 phút',cue:'Mở Phiếu ra về. Phiếu lưu trên từng thiết bị; chia sẻ tự nguyện. Bình chọn chủ đề tiếp bằng giơ tay. Tải tổng hợp rồi đóng phòng.',text:`Trước khi kết thúc, mỗi người dành ba phút ghi ba dòng: một điều hôm nay khiến tôi đổi ý; một việc tôi sẽ thử; và một chủ đề tôi muốn cùng trao đổi tiếp.

Nếu dùng Phiếu ra về trong app, nội dung được lưu trên thiết bị của bạn, không tự đưa lên màn hình chung. Bạn có thể tải về. Nếu đang dùng chung điện thoại của nhóm, mỗi người có thể dùng giấy hoặc thiết bị riêng. Ai muốn chia sẻ thì mình cùng nghe.

[Mời ba chia sẻ ngắn.]

Nếu có buổi tiếp theo, các bạn muốn đi sâu vào kiểm chứng ý tưởng, marketing với AI, hay học và làm việc nhóm với AI? Mỗi người chọn một hướng bằng giơ tay nhé. Tôi sẽ ghi lại để xây dựng nội dung phù hợp hơn với nhu cầu của các bạn.

Trở lại chủ đề “AI On. Bật tư duy kinh doanh, làm chủ cách học”, tôi mong các bạn nhớ ba việc có thể làm ngay: làm rõ vấn đề trước khi hỏi, kiểm tra điều mình đang tin, và tự giải thích lại điều mình vừa học.

Lần tới khi mở AI, thử dừng vài giây và hỏi: mình đang cần giải quyết điều gì, mình đã biết gì, và làm thế nào để biết câu trả lời này dùng được?

Cảm ơn các bạn vì những câu chuyện, câu hỏi và cả những lần đổi ý hôm nay. Mong rằng sau buổi này, mỗi người có một bước nhỏ để thử tiếp, và còn nhiều điều chúng ta muốn cùng trao đổi.`},
    {title:'Lời ứng biến khi cần',time:'Tùy tình huống',cue:'Chỉ dùng đoạn phù hợp, không đọc toàn bộ trong chương trình.',text:`Nếu phòng im lặng: “Mình chưa cần trả lời ngay trước cả phòng. Mỗi bạn viết một ý trong sáu mươi giây, rồi nói với người bên cạnh. Tôi sẽ mời một vài cặp chia sẻ sau.”

Nếu ý kiến khác nhau: “Hai cách nhìn này đang dựa trên giả định nào khác nhau? Mình có thể thử điều gì để biết cách nào phù hợp hơn?”

Nếu câu trả lời AI có vẻ sai: “Mình tạm đánh dấu chỗ này là chưa chắc. Cần đối chiếu nguồn nào hoặc hỏi ai để kiểm tra? Nhóm chưa cần dùng nó làm căn cứ quyết định.”

Nếu mạng lỗi: “Mình chuyển sang giấy. Mỗi người viết một phương án, cả nhóm chọn ba phương án để phản biện. Bài toán và quyền quyết định của các bạn vẫn tiếp tục.”

Nếu nhóm xong sớm: “Hãy tìm một tình huống khiến phương án của mình thất bại, hoặc một tác động phụ đến chi phí, thời gian hay người dùng.”

Nếu bị trễ giờ: “Tôi xin rút ngắn phần chia sẻ chung để giữ thời gian cho từng nhóm trình bày và phần tự kiểm tra việc học. Những câu hỏi còn lại mình ghi lại ở phiếu cuối buổi.”`}
  ]
};
