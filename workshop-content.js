/* AI On: nghĩ trước, tự chọn, hiểu bằng lời mình. */
const WORKSHOP = {
  "version": "journey-v1",
  "title": "AI On. Bật tư duy kinh doanh, làm chủ cách học",
  "premise": "Một quán ăn gần trường đã giảm giá nhưng vẫn ít sinh viên mua. Chưa biết nguyên nhân thực tế. Cả phòng cùng tìm hiểu: mình đang đoán điều gì và cần hỏi người mua điều gì trước khi chọn cách làm?",
  "roles": [
    "Một bạn thao tác",
    "Một bạn đọc",
    "Một bạn ghi",
    "Một bạn chia sẻ; các bạn còn lại cùng góp ý"
  ],
  "criteria": [
    [
      "BẬT tư duy kinh doanh",
      "Tách điều mình đoán khỏi điều cần tìm hiểu ở người mua."
    ],
    [
      "NGHĨ để tự quyết định",
      "Chọn một cách làm và nói rõ lý do, dù AI gợi ý khác."
    ],
    [
      "HỌC để hiểu thật",
      "Tự giải thích lại một nội dung bằng ví dụ của mình."
    ]
  ],
  "stages": [
    {
      "id": "solve",
      "name": "BẬT · Nhìn ra vấn đề",
      "minute": "30-50 phút",
      "task": "Trước AI: chọn một nguyên nhân bạn đang đoán. Sau AI: nêu điều cần hỏi người mua để biết rõ hơn. Chưa cần tìm đáp án đúng.",
      "prompt": "Tôi là sinh viên năm nhất. Một quán gần trường giảm giá nhưng vẫn ít sinh viên mua. Gợi ý 3 nguyên nhân có thể xảy ra, nói rõ chỉ là giả thuyết. Với mỗi nguyên nhân, cho 1 câu hỏi dễ hỏi người mua để tìm hiểu. Không kết luận nguyên nhân thật, không tư vấn kinh doanh dài.",
      "choice": "Bây giờ nhóm muốn hỏi người mua điều gì? Vì sao?",
      "example": "Ban đầu nhóm đoán do giá. Bây giờ muốn hỏi lần gần nhất bạn chọn quán khác là vì điều gì, vì giảm giá có thể chưa giải quyết đúng bất tiện."
    },
    {
      "id": "validate",
      "name": "NGHĨ · Tự chọn cách làm",
      "minute": "57-77 phút",
      "task": "Trước AI: nói nhóm muốn làm gì. Sau AI: chọn một cách vừa sức và một lý do. Được giữ lựa chọn ban đầu; không cần đồng ý với AI.",
      "prompt": "Tôi là sinh viên năm nhất. Dựa trên câu hỏi và điều nhóm đã nghe về quán gần trường giảm giá nhưng ít người mua, gợi ý 3 việc nhỏ để hiểu người mua hơn trước khi sửa cách bán. Mỗi việc 1 câu và lý do ngắn. Chưa cần chi tiền, tính vốn hay lập kế hoạch. Mời nhóm tự chọn, không quyết định thay.",
      "choice": "Nhóm chọn làm gì tiếp? Vì sao cách đó phù hợp?",
      "example": "Nhóm chọn hỏi 3 bạn về lần gần nhất mua bữa trưa vì làm được ngay. Chưa chọn quảng cáo thêm vì chưa biết vì sao các bạn ít mua."
    },
    {
      "id": "learn",
      "name": "HỌC · Hiểu bằng lời mình",
      "minute": "77-97 phút",
      "task": "Chọn một nội dung muốn hiểu, ghi cách hiểu hiện tại. Nhờ AI giải thích rồi đóng gợi ý, kể lại bằng một ví dụ của nhóm.",
      "prompt": "Tôi là sinh viên năm nhất. Hãy giải thích [chủ đề] bằng lời dễ hiểu và một ví dụ gần sinh viên. Tối đa 3 ý ngắn. Cuối cùng đặt một câu hỏi vận dụng dễ, chưa kèm đáp án. Không chấm điểm.",
      "choice": "Đóng gợi ý AI: nhóm giải thích nội dung này thế nào? Cho một ví dụ của mình.",
      "example": "Nhóm hiểu nhu cầu là điều người mua cần giải quyết. Ví dụ bạn chọn quán gần vì cần kịp vào lớp, không chỉ vì giá rẻ. Nếu chưa hiểu, nhóm ghi chỗ muốn hỏi lại."
    }
  ],
  "blocks": [
    {
      "title": "Chuẩn bị và nguyên tắc dẫn",
      "time": "Trước chương trình",
      "color": "#626779",
      "steps": "Giữ đúng chủ đề. Ba điểm đến: hiểu vấn đề, tự chọn có lý do, tự kiểm tra cách học.\nMỗi chặng: nghĩ cá nhân 60 giây, nói theo cặp/nhóm, một lượt AI, ghi ý sau. Không gửi AI thay cho bước nghĩ.\nDùng ví dụ giả lập để demo; AI trực tiếp dùng phòng thử riêng. Tạo phòng chính mới, 3 lượt mỗi nhóm.\nKhông tìm đáp án bí mật. Chấp nhận chưa biết, không đổi ý nếu có lý do. Nhóm im lặng: cho viết một từ rồi kể theo cặp.\nMạng lỗi: dùng ví dụ tĩnh ghi rõ giả lập và viết giấy. Không giả vờ đó là phản hồi AI thật."
    },
    {
      "title": "AI là gì? Tư duy kinh doanh là gì?",
      "time": "0-7 phút",
      "color": "#5546d7",
      "steps": "Mở bằng ví dụ: Có quán cà phê thuê mặt bằng 1 tỷ/tháng, bán thẻ 365.000 đồng uống cả năm — tức 1.000 đồng/ly. Hỏi: Theo bạn, họ lỗ hay lời? Cho 30 giây suy nghĩ, mời 2-3 ý.\nKhông spoil đáp án. Chốt: Câu trả lời phụ thuộc vào những điều chưa thấy — và đó chính là tư duy kinh doanh: hiểu vấn đề trước khi kết luận.\nHỏi: Bạn nào đã dùng ChatGPT hoặc AI? Giơ tay. AI sinh văn bản từ các mẫu đã học, không phải người, không luôn đúng. AI mở thêm góc nhìn, còn quyền nghĩ và chọn vẫn ở mình.\nHôm nay mình thử 3 việc: BẬT — nhìn ra vấn đề, NGHĨ — tự chọn có lý do, HỌC — hiểu bằng lời mình."
    },
    {
      "title": "Mở chủ đề: tình huống chung",
      "time": "7-15 phút",
      "color": "#5546d7",
      "steps": "Đọc tình huống: quán gần trường giảm giá nhưng ít người mua. Cho 60 giây nghĩ cá nhân, 2 phút trao đổi cặp, mời 2-3 ý. Chưa mở AI.\nCâu dẫn: Nếu là bạn, bạn nghĩ vì sao? Ghi một ý vào đầu rồi kể cho người bên cạnh."
    },
    {
      "title": "Làm mẫu: từ đoán sang hỏi",
      "time": "15-23 phút",
      "color": "#5546d7",
      "steps": "Chiếu ví dụ tĩnh ghi rõ giả lập. Minh họa 3 thao tác nhanh: ghi ý mình, gửi câu mẫu, chọn câu hỏi muốn hỏi người mua.\nCâu dẫn: Tôi đoán do giá. Tôi ghi lại, nhờ AI mở thêm góc nhìn, rồi chọn một câu hỏi để tìm hiểu. Điều thay đổi nằm ở cách tôi hiểu vấn đề."
    },
    {
      "title": "Vào nhóm và nhận tình huống",
      "time": "23-30 phút",
      "color": "#5546d7",
      "steps": "Tạo phòng chính mới, chiếu QR. Một thiết bị mỗi nhóm. Nhập mã, chọn nhóm, bấm Vào thực hành.\nCâu dẫn: Mỗi nhóm dùng một thiết bị. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ. Lát nữa đổi vai."
    },
    {
      "title": "BẬT: nhìn ra vấn đề",
      "time": "30-50 phút",
      "color": "#5546d7",
      "steps": "3 phút nghĩ và chọn nguyên nhân ban đầu; 7 phút gửi một câu mẫu và đọc; 5 phút chọn câu hỏi; 5 phút lưu và chia sẻ. Nhắc phân biệt giả thuyết với thông tin thật.\nCâu dẫn: Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý. Đó là suy nghĩ trước AI. Gửi câu mẫu, đọc gợi ý, chọn một câu muốn hỏi người mua và ghi lý do."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "50-57 phút",
      "color": "#5546d7",
      "steps": "Nghỉ 7 phút. Đổi người thao tác và chia sẻ. Hỗ trợ nhóm chưa lưu BẬT.\nCâu dẫn: Nghỉ bảy phút nhé. Đổi người thao tác. Mỗi bạn giữ lại một điều mình vừa nhận ra khác với dự đoán ban đầu."
    },
    {
      "title": "NGHĨ: tự chọn cách làm",
      "time": "57-77 phút",
      "color": "#5546d7",
      "steps": "3 phút tự chọn việc trước AI, 7 phút dùng mẫu và đọc, 5 phút chọn có lý do, 5 phút lưu và trao đổi.\nCâu dẫn: Nếu chưa hỏi AI, nhóm muốn làm gì tiếp? Ghi một ý ngắn. Sau đó gửi mẫu, đọc gợi ý và chọn một cách vừa sức. Được giữ lựa chọn cũ."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "color": "#5546d7",
      "steps": "3 phút chọn nội dung và ghi hiểu ban đầu; 5 phút đọc gợi ý; 4 phút đóng AI kể theo cặp; 4 phút ví dụ mới; 4 phút lưu.\nCâu dẫn: Chọn nội dung đang học mà còn chưa rõ. Nhờ AI giải thích, đóng gợi ý, kể lại bằng ví dụ của mình."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "97-115 phút",
      "color": "#5546d7",
      "steps": "Sân khấu hiển thị bài nhóm. Mỗi nhóm 1 phút chia sẻ, nhóm nghe góp một câu thân thiện. Dành thời gian nối lại chủ đề.\nCâu dẫn: Mỗi nhóm: Lúc đầu nghĩ… Bây giờ chọn… vì… Khi học, hiểu rõ hơn… bằng ví dụ…"
    },
    {
      "title": "Hỏi đáp mở",
      "time": "115-130 phút",
      "color": "#087e5b",
      "steps": "15 phút hỏi tự do. Sinh viên hỏi bất kỳ điều gì: về AI, về cách học, về kinh doanh, về buổi hôm nay.\nGợi ý: Mời 3-5 câu hỏi. Nếu ít người hỏi, dùng câu gợi: “Bạn nào có điều bất ngờ hôm nay?”, “Bạn nào muốn thử thêm điều gì với AI?”.\nCó thể gom câu hỏi trên giấy hoặc chat nếu sinh viên ngại nói trước lớp."
    },
    {
      "title": "AI On: mang cách nghĩ và cách học về",
      "time": "130-150 phút",
      "color": "#5546d7",
      "steps": "Phiếu ra về: ghi thay đổi cách nhìn vấn đề, một cách học sẽ thử tiếp. Chia sẻ tự nguyện 2-3 bạn. Giơ tay chọn chủ đề tiếp.\nTóm lại: BẬT — hiểu trước khi giải. NGHĨ — tự chọn có lý do. HỌC — hiểu bằng lời mình. AI mở thêm góc nhìn, mình vẫn là người nghĩ và học.\nTải tổng hợp rồi đóng phòng."
    }
  ],
  "speech": [
    {
      "title": "AI là gì? Tư duy kinh doanh là gì?",
      "time": "0-7 phút",
      "cue": "Mở bằng ví dụ thẻ cà phê 365K. 30 giây suy nghĩ, mời 2-3 ý. Không spoil. Rồi hỏi giơ tay ai đã dùng AI.",
      "text": "Chào các bạn. Trước khi vào chủ đề, tôi kể một chuyện thật. Có một quán cà phê trong showroom nội thất xa xỉ ở trung tâm thành phố, tiền thuê mặt bằng 1 tỷ đồng mỗi tháng. Bình thường một tách cà phê ở đây giá cả trăm ngàn. Rồi một ngày họ tung thẻ 365.000 đồng — uống cả năm, mỗi ngày một ly, tức chỉ 1.000 đồng.\nTheo các bạn, họ đang lỗ hay đang lời? Nghĩ 30 giây.\n[Mời 2-3 ý. Không công bố đáp án. Có thể nghe: lỗ nặng, câu khách, quảng cáo...]\nTôi chưa trả lời ngay, nhưng gợi ý thế này: đáp án phụ thuộc vào những điều mình chưa thấy — ai thật sự trả tiền, khách đến làm gì ngoài uống cà phê, và quán kiếm tiền ở đâu ngoài quầy pha chế. Khi mình dừng lại để hỏi những câu đó thay vì kết luận ngay, mình đang bật tư duy kinh doanh.\nBây giờ tôi hỏi nhanh: bạn nào đã dùng ChatGPT, Gemini hoặc một công cụ AI nào? Giơ tay cho tôi.\n[Ghi nhận, không bình luận đúng sai.]\nAI là chương trình sinh văn bản từ các mẫu đã học. Nó không phải người, không luôn đúng, và không hiểu hoàn cảnh riêng của bạn. Nhưng nó giúp mở thêm góc nhìn — giống như khi bạn vừa nghĩ về quán cà phê kia, có bạn nhìn từ góc chi phí, có bạn nhìn từ góc marketing. AI cũng làm vậy, nhưng nhanh hơn.\nChủ đề hôm nay: “AI On. Bật tư duy kinh doanh, làm chủ cách học”. Mình sẽ thử 3 việc: BẬT — nhìn ra vấn đề. NGHĨ — tự chọn có lý do. HỌC — hiểu bằng lời mình.\nCuối buổi, tôi muốn nghe hai điều từ chính các bạn: mình đã nhìn vấn đề khác đi thế nào, và đã làm gì để hiểu một nội dung rõ hơn. Còn câu chuyện thẻ cà phê — mình sẽ quay lại nếu còn thời gian."
    },
    {
      "title": "Mở chủ đề: tình huống chung",
      "time": "7-15 phút",
      "cue": "Đọc tình huống. 60 giây nghĩ cá nhân, 2 phút trao đổi cặp, mời 2-3 ý. Chưa mở AI.",
      "text": "Một quán gần trường giảm giá nhưng vẫn ít sinh viên mua. Nếu là bạn, bạn nghĩ vì sao? Mỗi người tự nghĩ một ý trong sáu mươi giây rồi kể cho người bên cạnh. Chưa cần AI.\n[Mời các ý: giá, món, chờ lâu, vị trí hoặc chưa đủ thông tin. Không công bố đáp án.]\nNhững ý này là điều mình đang đoán. Hôm nay mình sẽ thử tìm xem cần hỏi gì trước khi chọn giải pháp."
    },
    {
      "title": "Làm mẫu: từ đoán sang hỏi",
      "time": "15-23 phút",
      "cue": "Chiếu ví dụ tĩnh ghi rõ giả lập. 3 thao tác nhanh: ghi ý, gửi mẫu, chọn câu hỏi.",
      "text": "Tôi đoán do giá nên định giảm thêm. Nhưng đó mới là suy nghĩ của tôi. Tôi ghi “lúc đầu tôi đoán do giá”.\nTôi dùng câu hỏi có sẵn để nhờ AI mở thêm góc nhìn. Ví dụ giả lập: AI nhắc có thể món chưa phù hợp hoặc giờ trưa chờ lâu. Tôi chọn hỏi “Lần gần nhất bạn chọn quán khác là vì điều gì?”.\nĐiều thay đổi nằm ở cách tôi hiểu vấn đề, không phải tôi có câu trả lời dài hơn. Trong app, mỗi lượt chỉ cần ghi một ý, gửi câu mẫu, rồi ghi một câu sau khi đọc."
    },
    {
      "title": "Vào nhóm và nhận tình huống",
      "time": "23-30 phút",
      "cue": "Tạo phòng chính mới, chiếu QR. Một thiết bị mỗi nhóm.",
      "text": "Mỗi nhóm dùng một thiết bị để gửi AI. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ; các bạn còn lại góp ý. Lát nữa mình đổi người thao tác.\nQuét QR, chọn nhóm rồi vào chặng BẬT. Chưa cần bấm gửi: mỗi người nói ý mình trước, nhóm mới chọn một ý ghi vào ô đầu.\nBạn chưa biết thì ghi “chưa đủ thông tin”. Không có điểm thi ở đây; tôi muốn nghe lý do của nhóm."
    },
    {
      "title": "BẬT: nhìn ra vấn đề",
      "time": "30-50 phút",
      "cue": "3 phút nghĩ và chọn nguyên nhân; 7 phút gửi mẫu và đọc; 5 phút chọn câu hỏi; 5 phút lưu.",
      "text": "Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý: giá, món, chờ lâu, vị trí hoặc chưa đủ thông tin. Đó là suy nghĩ trước AI.\nBây giờ đọc câu mẫu và gửi một lần. AI đưa ra khả năng nào khác? Khả năng đó cần hỏi ai, hỏi điều gì mới rõ hơn?\nNhóm chọn một câu muốn hỏi người mua và ghi lý do. Không cần chọn nguyên nhân đúng ngay.\nNếu AI khẳng định chắc mà chưa có thông tin, mình đánh dấu chưa chắc. Khi bắt đầu từ điều người mua đang gặp, mình đang bật tư duy kinh doanh. Bấm Lưu."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "50-57 phút",
      "cue": "Nghỉ 7 phút. Đổi người thao tác và chia sẻ.",
      "text": "Mình nghỉ bảy phút nhé. Khi quay lại, đổi người thao tác và người chia sẻ. Mỗi bạn giữ lại một điều mình vừa nhận ra khác với dự đoán ban đầu."
    },
    {
      "title": "NGHĨ: tự chọn cách làm",
      "time": "57-77 phút",
      "cue": "3 phút tự chọn việc trước AI, 7 phút dùng mẫu và đọc, 5 phút chọn có lý do, 5 phút lưu.",
      "text": "Nếu chưa hỏi AI, nhóm muốn làm gì tiếp? Ghi một ý ngắn, ví dụ hỏi thêm vài bạn hoặc quan sát giờ trưa.\nGửi câu mẫu. Trong những gợi ý AI đưa, cách nào nhóm làm được và giúp hiểu thêm điều quan trọng?\nĐược giữ lựa chọn cũ, đổi lựa chọn hoặc chưa chọn được. Điều tôi muốn nghe là vì sao.\nKhi cân nhắc thời gian, người thực hiện và điều muốn tìm hiểu, các bạn đang tự quyết định. AI có thể đưa phương án; trách nhiệm chọn vẫn ở mình."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "cue": "3 phút chọn nội dung; 5 phút đọc gợi ý; 4 phút đóng AI kể theo cặp; 4 phút ví dụ mới; 4 phút lưu.",
      "text": "Chuyển sang vế “làm chủ cách học”. Chọn một nội dung đang học mà còn chưa rõ. Nếu chưa nghĩ ra, dùng mẫu “nhu cầu khách hàng”.\nTrước khi gửi, viết một câu: hiện nhóm hiểu gì, hoặc đang mắc ở đâu?\nChọn cách nhờ AI: dễ hiểu hơn, cho ví dụ hoặc hỏi một câu vận dụng. Gửi một lần.\nĐọc xong, đóng phần gợi ý. Mỗi người kể lại một ý cho người bên cạnh rồi nghĩ ví dụ khác ví dụ AI.\nLàm chủ cách học là biết mình cần hiểu gì, chọn cách hỏi và tự kiểm tra bằng cách dùng lại kiến thức."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "97-115 phút",
      "cue": "Sân khấu hiển thị bài nhóm. Mỗi nhóm 1 phút, nhóm nghe góp một câu.",
      "text": "Mỗi nhóm có một phút theo ba câu: “Lúc đầu nhóm nghĩ... Sau khi hỏi và nghe, nhóm chọn... vì... Khi học, nhóm đã hiểu rõ hơn... bằng ví dụ...”.\nNhóm nghe có thể hỏi “Vì sao bạn chọn?” hoặc “Bạn kể ví dụ khác được không?”. Mình không tìm nhóm giỏi nhất; mình nhìn xem cách nghĩ và cách học đã thay đổi thế nào.\nTôi ghi nhận nhóm tự đặt câu hỏi, giữ quan điểm có lý do hoặc nhận ra điều chưa hiểu."
    },
    {
      "title": "Hỏi đáp mở",
      "time": "115-130 phút",
      "cue": "15 phút hỏi tự do. Mời 3-5 câu hỏi. Gom trên giấy nếu sinh viên ngại.",
      "text": "Trước khi kết thúc, mình dành thời gian để các bạn hỏi bất kỳ điều gì: về AI, về cách học, về kinh doanh, hoặc về buổi hôm nay.\nBạn nào có câu hỏi? Giơ tay hoặc viết ra giấy gửi lên.\n[Nếu ít người hỏi:] Tôi hỏi ngược nhé: Bạn nào có điều bất ngờ hôm nay? Bạn nào muốn thử thêm điều gì với AI mà chưa kịp?\n[Trả lời ngắn gọn, thừa nhận điều chưa biết. Ghi lại câu hỏi hay để dùng cho buổi sau.]"
    },
    {
      "title": "AI On: mang cách nghĩ và cách học về",
      "time": "130-150 phút",
      "cue": "Phiếu ra về 10 phút, chia sẻ tự nguyện 5 phút, bình chọn chủ đề 5 phút.",
      "text": "Mỗi bạn ghi một thay đổi trong cách nhìn vấn đề và một cách học sẽ thử lại. Ví dụ “Trước khi tìm giải pháp, em sẽ hỏi người gặp vấn đề” và “Khi chưa hiểu, em sẽ xin ví dụ rồi thử kể lại”.\nBạn nào thấy chưa thay đổi cũng có thể ghi câu mình còn đang nghĩ.\nVới chủ đề “AI On”, hôm nay mình đã thử: hiểu vấn đề trước, tự chọn có lý do và tự giải thích điều vừa học. AI mở thêm góc nhìn, còn mình vẫn là người nghĩ và học.\nCảm ơn các bạn. Nếu có buổi tiếp, các bạn muốn tìm hiểu marketing, kiểm chứng ý tưởng hay dùng AI để học và làm việc nhóm? Giơ tay chọn."
    }
  ]
};
