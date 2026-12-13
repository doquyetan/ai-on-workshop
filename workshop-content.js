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
      "steps": "Hỏi ai đã nghe về AI, ai đã dùng AI. Giới thiệu AI ngắn gọn: AI dự đoán nội dung hợp lý, làm tốt việc có khuôn mẫu, có thể sai một cách tự tin, cần kiểm chứng. Gắn với quản trị kinh doanh và marketing: học để tư duy, không chỉ thực thi.\nChiếu video khoảng 1 phút. Hỏi ba câu, mỗi câu 30 giây suy nghĩ, mời 2 đến 3 ý. Không trả lời đáp án ngay.\nChốt: mỗi câu hỏi mở ra một điều mà video chưa cho thấy. Giới thiệu ba bước BẬT, NGHĨ, HỌC."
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
      "steps": "Thời gian là mức tối đa. Nhóm xong sớm thì chuyển sang chặng sau, không cần chờ hết giờ.\nSinh viên tự làm theo tốc độ nhóm: nghĩ và chọn nguyên nhân → gửi câu mẫu cho AI → chọn câu hỏi muốn hỏi người mua → lưu.\nNhắc: phân biệt giả thuyết với thông tin thật. Đi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý. Gửi câu mẫu, đọc gợi ý, chọn một câu muốn hỏi người mua. Xong thì bấm Lưu."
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
      "steps": "Thời gian là mức tối đa. Nhóm xong sớm thì chuyển sang chặng sau, không cần chờ hết giờ.\nSinh viên tự làm theo tốc độ nhóm: ghi ý muốn làm trước AI → gửi câu mẫu → chọn cách làm có lý do → lưu.\nĐược giữ lựa chọn cũ nếu có lý do. Đi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Nhóm muốn làm gì tiếp? Ghi một ý, gửi mẫu, đọc gợi ý rồi chọn một cách vừa sức. Xong thì bấm Lưu."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "color": "#5546d7",
      "steps": "Thời gian là mức tối đa. Nhóm xong sớm thì chuyển sang chặng sau, không cần chờ hết giờ.\nSinh viên tự làm theo tốc độ nhóm: chọn nội dung còn chưa rõ → ghi hiểu ban đầu → gửi cho AI → đóng gợi ý, kể lại và nghĩ ví dụ mới → lưu.\nĐi quẩn hỏi nhóm còn kẹt ở đâu.\nCâu dẫn: Chọn nội dung đang học mà còn chưa rõ. Nhờ AI giải thích, đóng gợi ý, kể lại bằng ví dụ của mình. Xong thì bấm Lưu."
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
      "cue": "Hỏi ai đã nghe về AI, ai đã dùng AI. Giới thiệu AI thật ngắn gọn, gắn với quản trị kinh doanh và marketing. Chiếu video khoảng 1 phút, hỏi ba câu, rồi nêu ba bước BẬT, NGHĨ, HỌC.",
      "text": "Chào các bạn. Trước khi bắt đầu, tôi muốn biết vài điều.\nBạn nào đã nghe đến AI, giơ tay giúp tôi.\nBạn nào đã dùng ChatGPT, Gemini hoặc một công cụ AI khác để học hoặc làm việc, giơ tay.\n[Đếm nhanh, ghi nhận, không bình luận đúng sai.]\nCảm ơn các bạn. Tôi giới thiệu nhanh về AI để chúng ta có cùng điểm xuất phát.\nAI là các hệ thống có thể viết, tóm tắt, phân tích và tạo hình ảnh dựa trên lượng dữ liệu rất lớn. Khi trả lời, AI dự đoán nội dung hợp lý nhất để tiếp nối câu hỏi. Vì vậy, AI làm rất tốt những việc có khuôn mẫu, nhưng có thể sai một cách rất tự tin. Mọi số liệu và nhận định quan trọng đều cần kiểm chứng.\nVới các bạn học quản trị kinh doanh và marketing, AI đang làm được nhiều việc mà chúng ta từng coi là phần việc của mình: viết báo cáo, phân tích thị trường, lập kế hoạch truyền thông, làm nội dung. Điều quyết định không nằm ở ngành học, mà ở việc bạn học để làm gì. Nếu học để làm theo quy trình, AI sẽ là đối thủ. Nếu học để tư duy, tức là hiểu vấn đề trước khi giải quyết và đưa ra quyết định có lý do, thì AI là công cụ mạnh trong tay bạn.\nHôm nay, chúng ta không học cách dùng AI cho nhanh. Chúng ta thực hành một cách nghĩ: nghĩ trước, dùng AI sau. Phần kiến thức nền về AI và cách viết prompt có trong mục Kiến thức AI cơ bản trên trang Sân chơi, các bạn có thể đọc thêm sau buổi học.\nBây giờ, mời các bạn xem một video ngắn.\n[Chiếu video YouTube Shorts về thẻ cà phê Thái Công 365.000đ, khoảng 1 phút.]\nSau video, tôi có ba câu hỏi. Mỗi câu các bạn suy nghĩ 30 giây, ai có ý kiến thì giơ tay.\nCâu 1: Theo bạn, quán này đang lỗ hay lời?\n[Mời 2 đến 3 ý kiến.]\nCâu 2: Vì sao quán bắt khách uống tại chỗ, không cho mang đi?\n[Mời 2 đến 3 ý kiến.]\nCâu 3: Nếu bạn mua thẻ này, bạn thực sự sẽ đến quán bao nhiêu lần trong một năm?\n[Mời vài con số. Phần lớn sẽ nói từ 20 đến 50 lần, không phải 365.]\nCảm ơn các bạn. Tôi chưa trả lời ngay. Mỗi câu hỏi vừa rồi mở ra một điều mà video chưa cho thấy. Chúng ta sẽ quay lại phân tích ở phần sau buổi học.\nĐiều tôi muốn các bạn ghi nhớ là: khi dừng lại để đặt câu hỏi thay vì kết luận ngay, bạn đang bật tư duy kinh doanh.\nChủ đề hôm nay là AI On: Bật tư duy kinh doanh, làm chủ cách học. Chúng ta sẽ thực hành ba bước: BẬT để nhìn ra vấn đề, NGHĨ để tự chọn cách làm có lý do, và HỌC để hiểu bằng lời của mình.\nCuối buổi, tôi mong nghe từ các bạn hai điều: bạn đã nhìn vấn đề khác đi như thế nào, và bạn đã làm gì để hiểu một nội dung rõ hơn."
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
      "text": "Các bạn làm theo nhịp nhóm, thường mười lăm đến hai mươi phút. Nhóm xong sớm thì sang chặng sau.\nMỗi người nêu một nguyên nhân. Nhóm chọn một ý. Đây là suy nghĩ trước khi có AI.\nBây giờ, hãy đọc câu mẫu và gửi một lần. AI đưa ra khả năng nào khác? Để kiểm tra khả năng đó, cần hỏi ai và hỏi điều gì?\nNhóm chọn một câu hỏi để hỏi người mua và ghi lại lý do.\nNếu AI đưa ra kết luận chắc chắn trong khi chưa có thông tin, hãy ghi chú rằng điều đó chưa chắc chắn. Khi bắt đầu từ điều người mua đang trải nghiệm, bạn đang bật tư duy kinh doanh. Sau đó, bấm Lưu."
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
      "text": "Các bạn làm theo nhịp nhóm, thường mười lăm đến hai mươi phút. Nhóm xong sớm thì sang chặng sau.\nTrước khi gửi câu mẫu, nhóm muốn làm gì tiếp theo? Hãy ghi một ý ngắn, chẳng hạn hỏi thêm vài bạn hoặc quan sát giờ trưa.\nGửi câu mẫu. Trong các gợi ý của AI, cách nào nhóm có thể làm được và giúp hiểu thêm điều quan trọng?\nNhóm có thể giữ lựa chọn ban đầu, đổi sang lựa chọn khác, hoặc chưa chọn. Điều tôi muốn nghe là lý do.\nKhi cân nhắc thời gian, người thực hiện và điều cần tìm hiểu, nhóm đang tự quyết định. AI có thể đưa ra phương án, nhưng trách nhiệm lựa chọn thuộc về nhóm."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "77-97 phút",
      "cue": "Nhóm tự thực hiện: chọn nội dung, gửi AI, đóng gợi ý và kể lại, lưu lại. Đi quanh hỗ trợ.",
      "text": "Các bạn làm theo nhịp nhóm, thường mười lăm đến hai mươi phút. Nhóm xong sớm thì sang chặng sau.\nHãy chọn một nội dung đang học mà bạn chưa hiểu rõ. Nếu chưa nghĩ ra, có thể dùng mẫu “nhu cầu khách hàng”.\nTrước khi gửi, hãy viết một câu: nhóm đang hiểu gì, và chỗ nào còn vướng?\nChọn cách nhờ AI: giải thích dễ hiểu hơn, đưa ví dụ, hoặc đặt một câu hỏi vận dụng. Gửi một lần.\nSau khi đọc, đóng phần gợi ý. Mỗi người kể lại một ý cho bạn bên cạnh, rồi nghĩ một ví dụ khác với ví dụ của AI.\nLàm chủ cách học nghĩa là biết mình cần hiểu điều gì, chọn cách hỏi phù hợp và tự kiểm tra bằng cách vận dụng kiến thức."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "97-115 phút",
      "cue": "Sân khấu hiển thị bài của các nhóm. Mỗi nhóm chia sẻ trong một phút. Video tư duy hệ thống hiện trên màn hình (khoảng ____ phút) rồi mời 2 đến 3 bạn chia sẻ. Chấm nhanh năm nhóm theo ba tiêu chí, công bố nhóm cao nhất và trao quà.",
      "text": "Mỗi nhóm có một phút để trình bày theo ba ý: lúc đầu nhóm nghĩ điều gì, sau khi hỏi và đọc gợi ý nhóm đã chọn gì và vì sao, và khi học, nhóm đã hiểu rõ hơn điều gì qua ví dụ nào.\nCác nhóm khác có thể hỏi: “Vì sao bạn chọn như vậy?” hoặc “Bạn có thể kể một ví dụ khác không?”. Chúng ta không tìm nhóm giỏi nhất. Điều quan trọng là xem cách nghĩ và cách học đã thay đổi như thế nào.\nHãy hình dung hai người cùng hỏi AI cách kinh doanh hiệu quả. Cả hai đều nhận được danh sách quen thuộc: marketing, chăm sóc khách hàng, tối ưu chi phí, xây dựng thương hiệu.\nNgười thứ nhất dừng ở đó. Người thứ hai, vì đã hiểu doanh nghiệp của mình, sẽ hỏi tiếp: Vì sao khách không quay lại? Vì sao doanh thu tăng nhưng lợi nhuận lại giảm? Khâu nào đang khiến doanh nghiệp mất nhiều tiền nhất?\nBạn thấy khác biệt không? Người thứ nhất chỉ hỏi AI để tìm câu trả lời. Người thứ hai biết mình cần tìm câu trả lời nào.\nVì vậy, đừng chỉ dành thời gian để viết prompt thật hay. Hãy rèn tư duy logic, tư duy hệ thống và khả năng phân tích nguyên nhân gốc rễ. Khi AI có thể trả lời gần như mọi câu hỏi, lợi thế không còn nằm ở việc bạn hỏi được bao nhiêu câu, mà ở việc bạn có biết mình nên hỏi điều gì hay không.\nMời các bạn xem một video ngắn về tư duy hệ thống.\n[Video “AI và tư duy hệ thống” hiện trên màn hình, khoảng ____ phút.]\nSau video, mời 2 đến 3 bạn chia sẻ một điều mình vừa nghĩ khác đi.\nSau khi cả năm nhóm trình bày, chúng ta cùng chấm nhanh theo ba tiêu chí, mỗi tiêu chí từ 1 đến 3 điểm:\nMột, nhóm hiểu vấn đề: nêu được nguyên nhân cần kiểm chứng, không kết luận khi chưa có thông tin.\nHai, nhóm tự lựa chọn: có lý do rõ cho cách làm đã chọn.\nBa, nhóm tự giải thích: kể lại được bằng ví dụ của chính nhóm.\nNgười điều phối ghi điểm công khai trên màn hình. Nhóm có tổng điểm cao nhất được nhận quà. Nếu hòa, nhóm đặt được câu hỏi tốt hơn sẽ được ưu tiên.\nLưu ý: đây là đánh giá nhanh trong buổi học, không phải kết luận về năng lực từng bạn.\nTôi sẽ ghi nhận những nhóm biết đặt câu hỏi, giữ quan điểm có lý do, hoặc nhận ra điều mình chưa hiểu."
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
