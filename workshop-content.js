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
      "steps": "Chiếu video YouTube Shorts về thẻ cà phê Thái Công 365.000đ (~1 phút). Sau video hỏi 3 câu, cho 30 giây mỗi câu, mời 2-3 ý: (1) Họ đang lỗ hay lời? (2) Tại sao bắt uống tại chỗ, không cho mang đi? (3) Bạn mua thẻ thì thật sự đến bao nhiêu lần trong năm?\nKhông spoil đáp án. Chốt: Mỗi câu hỏi mở ra một lớp mà mình chưa thấy — đó là tư duy kinh doanh.\nHỏi giơ tay ai dùng AI. Giới thiệu: AI viết báo cáo, dựng content, phân tích dữ liệu — đúng việc QTKD/Marketing. Nghịch lý Moravec: máy giỏi việc lặp lại, con người giỏi thấu hiểu và ứng biến. Học để tư duy, không chỉ thực thi → AI là công cụ chứ không phải đối thủ.\nHôm nay mình thử 3 việc: BẬT — nhìn ra vấn đề, NGHĨ — tự chọn có lý do, HỌC — hiểu bằng lời mình."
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
      "steps": "Sinh viên tự làm theo tốc độ nhóm: nghĩ và chọn nguyên nhân → gửi câu mẫu cho AI → chọn câu hỏi muốn hỏi người mua → lưu.\nNhắc: phân biệt giả thuyết với thông tin thật. Đi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý. Gửi câu mẫu, đọc gợi ý, chọn một câu muốn hỏi người mua. Xong thì bấm Lưu."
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
      "steps": "Sinh viên tự làm theo tốc độ nhóm: ghi ý muốn làm trước AI → gửi câu mẫu → chọn cách làm có lý do → lưu.\nĐược giữ lựa chọn cũ nếu có lý do. Đi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Nhóm muốn làm gì tiếp? Ghi một ý, gửi mẫu, đọc gợi ý rồi chọn một cách vừa sức. Xong thì bấm Lưu."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "color": "#5546d7",
      "steps": "Sinh viên tự làm theo tốc độ nhóm: chọn nội dung còn chưa rõ → ghi hiểu ban đầu → gửi cho AI → đóng gợi ý, kể lại và nghĩ ví dụ mới → lưu.\nĐi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Chọn nội dung đang học mà còn chưa rõ. Nhờ AI giải thích, đóng gợi ý, kể lại bằng ví dụ của mình. Xong thì bấm Lưu."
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
      "cue": "Chiếu video khoảng 1 phút. Hỏi ba câu, mỗi câu 30 giây suy nghĩ. Hỏi ai đã dùng AI. Giới thiệu AI trong quản trị kinh doanh và marketing, rồi nêu ba bước BẬT, NGHĨ, HỌC.",
      "text": "Chào các bạn. Trước khi vào chủ đề, mời các bạn xem một video ngắn.\n[Chiếu video YouTube Shorts về thẻ cà phê Thái Công 365.000đ, khoảng 1 phút.]\nSau video, tôi có ba câu hỏi. Mỗi câu các bạn suy nghĩ 30 giây, ai có ý kiến thì giơ tay.\nCâu 1: Theo bạn, quán này đang lỗ hay lời?\n[Mời 2 đến 3 ý kiến.]\nCâu 2: Vì sao quán bắt khách uống tại chỗ, không cho mang đi?\n[Mời 2 đến 3 ý kiến.]\nCâu 3: Nếu bạn mua thẻ này, bạn thực sự sẽ đến quán bao nhiêu lần trong một năm?\n[Mời vài con số. Phần lớn sẽ nói từ 20 đến 50 lần, không phải 365.]\nCảm ơn các bạn. Tôi chưa trả lời ngay. Mỗi câu hỏi vừa rồi mở ra một điều mà video chưa cho thấy. Chúng ta sẽ quay lại phân tích ở phần sau buổi học.\nĐiều tôi muốn các bạn ghi nhớ là: khi dừng lại để đặt câu hỏi thay vì kết luận ngay, bạn đang bật tư duy kinh doanh.\nBạn nào đã dùng ChatGPT, Gemini hoặc một công cụ AI khác, giơ tay giúp tôi.\n[Ghi nhận, không bình luận đúng sai.]\nTốt. Tôi muốn hỏi thêm một câu có thể khiến nhiều bạn không thoải mái.\nCác bạn đang học quản trị kinh doanh và marketing. Viết báo cáo, phân tích thị trường, lập kế hoạch truyền thông, làm nội dung, chạy quảng cáo, tổng hợp dữ liệu khách hàng: đó gần như là danh sách công việc mà các bạn đang được đào tạo để làm.\nHôm nay, AI có thể viết báo cáo, phân tích dữ liệu, tạo nội dung, thiết kế hình ảnh, soạn email và đề xuất kế hoạch chiến dịch. Nó làm nhanh hơn, chi phí thấp hơn và không cần nghỉ phép.\nCác nhà nghiên cứu gọi đây là nghịch lý Moravec. Máy tính làm tốt những việc con người thấy khó, như tính toán, phân tích và tổng hợp. Ngược lại, con người làm tốt những việc tự nhiên với mình, như thấu hiểu cảm xúc khách hàng, xử lý tình huống chưa từng gặp, đàm phán và xây dựng quan hệ. Những việc này máy vẫn làm chưa tốt.\nVì vậy, nếu công việc của bạn chủ yếu là ngồi trước máy tính và làm theo khuôn mẫu có sẵn, đó chính là phần AI thay thế nhanh nhất. Doanh nghiệp hiện nay đang đặt một câu hỏi khác: liệu AI có làm được việc này không?\nTôi không nói điều này để các bạn lo lắng. Ngành quản trị kinh doanh và marketing vẫn rất cần thiết. Điều quyết định là bạn học để làm gì. Nếu học chỉ để làm theo quy trình, AI sẽ là đối thủ cạnh tranh. Nếu học để tư duy, tức là hiểu vấn đề trước khi giải quyết, đặt đúng câu hỏi và đưa ra quyết định có lý do, thì AI là công cụ rất mạnh trong tay bạn.\nĐó là lý do tôi có mặt hôm nay. Mục tiêu không phải hướng dẫn các bạn dùng ChatGPT, mà cùng thực hành một cách nghĩ: nghĩ trước, dùng AI sau.\nChủ đề hôm nay là AI On: Bật tư duy kinh doanh, làm chủ cách học. Chúng ta sẽ thực hành ba bước: BẬT để nhìn ra vấn đề, NGHĨ để tự chọn cách làm có lý do, và HỌC để hiểu bằng lời của mình.\nCuối buổi, tôi mong nghe từ các bạn hai điều: bạn đã nhìn vấn đề khác đi như thế nào, và bạn đã làm gì để hiểu một nội dung rõ hơn."
    },
    {
      "title": "Mở chủ đề: tình huống chung",
      "time": "7-15 phút",
      "cue": "Đọc tình huống. Cho 60 giây suy nghĩ cá nhân, sau đó trao đổi theo cặp. Chưa mở AI.",
      "text": "Một quán gần trường giảm giá nhưng vẫn ít sinh viên mua. Theo bạn, vì sao?\nHãy suy nghĩ trong 60 giây, sau đó kể cho bạn bên cạnh.\n[Mời 2 đến 3 ý kiến: giá, món ăn, thời gian chờ, vị trí hoặc chưa đủ thông tin. Không công bố đáp án.]\nNhững điều vừa nêu là phỏng đoán của chúng ta. Hôm nay, chúng ta sẽ học cách xác định cần hỏi điều gì trước khi chọn giải pháp."
    },
    {
      "title": "Làm mẫu: từ đoán sang hỏi",
      "time": "15-23 phút",
      "cue": "Chiếu ví dụ tĩnh, ghi rõ là giả lập. Minh họa ba thao tác: ghi ý, gửi câu mẫu, chọn câu hỏi.",
      "text": "Tôi đoán quán ít khách vì giá cao, nên định giảm giá thêm. Đây chỉ là suy nghĩ của tôi, chưa phải dữ kiện. Tôi ghi lại: “Lúc đầu tôi đoán do giá.”\nTôi dùng câu mẫu có sẵn để nhờ AI mở thêm góc nhìn. Ví dụ giả lập: AI gợi ý rằng món chưa phù hợp, hoặc giờ trưa phải chờ lâu. Tôi chọn câu hỏi: “Lần gần nhất bạn chọn quán khác là vì điều gì?”\nĐiều thay đổi nằm ở cách tôi hiểu vấn đề, không phải ở độ dài của câu trả lời. Trên ứng dụng, mỗi lượt chỉ cần ghi một ý, gửi câu mẫu, rồi ghi một câu sau khi đọc xong."
    },
    {
      "title": "Vào nhóm và nhận tình huống",
      "time": "23-30 phút",
      "cue": "Tạo phòng chính mới và chiếu mã QR. Mỗi nhóm dùng một thiết bị.",
      "text": "Mỗi nhóm sử dụng một thiết bị để gửi câu hỏi cho AI. Trong nhóm có một bạn thao tác, một bạn đọc, một bạn ghi và một bạn chia sẻ. Các bạn còn lại góp ý. Khi chuyển sang lượt mới, hãy đổi người thao tác.\nQuét mã QR, chọn nhóm rồi vào chặng BẬT. Chưa cần gửi ngay. Mỗi người nêu ý của mình trước, sau đó nhóm chọn một ý để ghi vào ô đầu tiên.\nNếu chưa biết, bạn có thể ghi “chưa đủ thông tin”. Buổi học này không chấm điểm. Tôi quan tâm đến lý do của nhóm."
    },
    {
      "title": "BẬT: nhìn ra vấn đề",
      "time": "30-50 phút",
      "cue": "Nhóm tự thực hiện: nêu nguyên nhân, gửi câu mẫu, chọn câu hỏi, lưu lại. Đi quanh hỗ trợ các nhóm.",
      "text": "Mỗi người nêu một nguyên nhân. Nhóm chọn một ý. Đây là suy nghĩ trước khi có AI.\nBây giờ, hãy đọc câu mẫu và gửi một lần. AI đưa ra khả năng nào khác? Để kiểm tra khả năng đó, cần hỏi ai và hỏi điều gì?\nNhóm chọn một câu hỏi để hỏi người mua và ghi lại lý do.\nNếu AI đưa ra kết luận chắc chắn trong khi chưa có thông tin, hãy ghi chú rằng điều đó chưa chắc chắn. Khi bắt đầu từ điều người mua đang trải nghiệm, bạn đang bật tư duy kinh doanh. Sau đó, bấm Lưu."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "50-57 phút",
      "cue": "Nghỉ 7 phút. Khi quay lại, đổi người thao tác và người chia sẻ.",
      "text": "Chúng ta nghỉ 7 phút. Khi quay lại, đổi người thao tác và người chia sẻ. Mỗi bạn ghi lại một điều mình nhận ra khác với dự đoán ban đầu."
    },
    {
      "title": "NGHĨ: tự chọn cách làm",
      "time": "57-77 phút",
      "cue": "Nhóm tự thực hiện: ghi ý định, gửi câu mẫu, chọn cách làm, lưu lại. Đi quanh hỗ trợ.",
      "text": "Trước khi gửi câu mẫu, nhóm muốn làm gì tiếp theo? Hãy ghi một ý ngắn, chẳng hạn hỏi thêm vài bạn hoặc quan sát giờ trưa.\nGửi câu mẫu. Trong các gợi ý của AI, cách nào nhóm có thể làm được và giúp hiểu thêm điều quan trọng?\nNhóm có thể giữ lựa chọn ban đầu, đổi sang lựa chọn khác, hoặc chưa chọn. Điều tôi muốn nghe là lý do.\nKhi cân nhắc thời gian, người thực hiện và điều cần tìm hiểu, nhóm đang tự quyết định. AI có thể đưa ra phương án, nhưng trách nhiệm lựa chọn thuộc về nhóm."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "cue": "Nhóm tự thực hiện: chọn nội dung, gửi AI, đóng gợi ý và kể lại, lưu lại. Đi quanh hỗ trợ.",
      "text": "Hãy chọn một nội dung đang học mà bạn chưa hiểu rõ. Nếu chưa nghĩ ra, có thể dùng mẫu “nhu cầu khách hàng”.\nTrước khi gửi, hãy viết một câu: nhóm đang hiểu gì, và chỗ nào còn vướng?\nChọn cách nhờ AI: giải thích dễ hiểu hơn, đưa ví dụ, hoặc đặt một câu hỏi vận dụng. Gửi một lần.\nSau khi đọc, đóng phần gợi ý. Mỗi người kể lại một ý cho bạn bên cạnh, rồi nghĩ một ví dụ khác với ví dụ của AI.\nLàm chủ cách học nghĩa là biết mình cần hiểu điều gì, chọn cách hỏi phù hợp và tự kiểm tra bằng cách vận dụng kiến thức."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "97-115 phút",
      "cue": "Sân khấu hiển thị bài của các nhóm. Mỗi nhóm chia sẻ trong một phút.",
      "text": "Mỗi nhóm có một phút để trình bày theo ba ý: lúc đầu nhóm nghĩ điều gì, sau khi hỏi và đọc gợi ý nhóm đã chọn gì và vì sao, và khi học, nhóm đã hiểu rõ hơn điều gì qua ví dụ nào.\nCác nhóm khác có thể hỏi: “Vì sao bạn chọn như vậy?” hoặc “Bạn có thể kể một ví dụ khác không?”. Chúng ta không tìm nhóm giỏi nhất. Điều quan trọng là xem cách nghĩ và cách học đã thay đổi như thế nào.\nTôi sẽ ghi nhận những nhóm biết đặt câu hỏi, giữ quan điểm có lý do, hoặc nhận ra điều mình chưa hiểu."
    },
    {
      "title": "Hỏi đáp mở",
      "time": "115-130 phút",
      "cue": "Dành 15 phút cho câu hỏi tự do. Mời 3 đến 5 câu hỏi. Có thể thu câu hỏi bằng giấy nếu sinh viên ngại phát biểu.",
      "text": "Trước khi kết thúc, các bạn có thể hỏi bất kỳ điều gì: về AI, về cách học, về kinh doanh hay về buổi học hôm nay.\nBạn nào có câu hỏi? Giơ tay hoặc ghi ra giấy để gửi lên.\n[Nếu ít câu hỏi:] Tôi xin hỏi ngược lại: hôm nay có điều gì khiến bạn bất ngờ? Có điều gì bạn muốn thử thêm với AI mà chưa kịp làm không?\n[Trả lời ngắn gọn, thừa nhận điều chưa biết. Ghi lại các câu hỏi hay để dùng cho buổi sau.]"
    },
    {
      "title": "AI On: mang cách nghĩ và cách học về",
      "time": "130-150 phút",
      "cue": "Phiếu ra về trong 10 phút. Chia sẻ tự nguyện trong 5 phút. Bình chọn chủ đề tiếp theo trong 5 phút.",
      "text": "Mỗi bạn ghi lại một thay đổi trong cách nhìn vấn đề và một cách học mình sẽ thử lại. Ví dụ: “Trước khi tìm giải pháp, tôi sẽ hỏi người đang gặp vấn đề” hoặc “Khi chưa hiểu, tôi sẽ xin một ví dụ và thử kể lại”.\nNếu chưa thấy thay đổi nào, hãy ghi lại điều bạn vẫn còn băn khoăn.\nVới chủ đề AI On, hôm nay chúng ta đã thực hành ba điều: hiểu vấn đề trước khi giải quyết, tự chọn cách làm có lý do và tự giải thích điều vừa học. AI mở thêm góc nhìn, còn bạn vẫn là người suy nghĩ và học.\nCảm ơn các bạn. Nếu có buổi tiếp theo, các bạn muốn tìm hiểu marketing, kiểm chứng ý tưởng kinh doanh, hay dùng AI để học và làm việc nhóm? Hãy giơ tay chọn."
    }
  ]
};
