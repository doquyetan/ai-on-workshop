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
      "minute": "35-55 phút",
      "task": "Trước AI: chọn một nguyên nhân bạn đang đoán. Sau AI: nêu điều cần hỏi người mua để biết rõ hơn. Chưa cần tìm đáp án đúng.",
      "prompt": "Tôi là sinh viên năm nhất. Một quán gần trường giảm giá nhưng vẫn ít sinh viên mua. Gợi ý 3 nguyên nhân có thể xảy ra, nói rõ chỉ là giả thuyết. Với mỗi nguyên nhân, cho 1 câu hỏi dễ hỏi người mua để tìm hiểu. Không kết luận nguyên nhân thật, không tư vấn kinh doanh dài.",
      "choice": "Bây giờ nhóm muốn hỏi người mua điều gì? Vì sao?",
      "example": "Ban đầu nhóm đoán do giá. Bây giờ muốn hỏi lần gần nhất bạn chọn quán khác là vì điều gì, vì giảm giá có thể chưa giải quyết đúng bất tiện."
    },
    {
      "id": "validate",
      "name": "NGHĨ · Tự chọn cách làm",
      "minute": "80-100 phút",
      "task": "Trước AI: nói nhóm muốn làm gì. Sau AI: chọn một cách vừa sức và một lý do. Được giữ lựa chọn ban đầu; không cần đồng ý với AI.",
      "prompt": "Tôi là sinh viên năm nhất. Dựa trên câu hỏi và điều nhóm đã nghe về quán gần trường giảm giá nhưng ít người mua, gợi ý 3 việc nhỏ để hiểu người mua hơn trước khi sửa cách bán. Mỗi việc 1 câu và lý do ngắn. Chưa cần chi tiền, tính vốn hay lập kế hoạch. Mời nhóm tự chọn, không quyết định thay.",
      "choice": "Nhóm chọn làm gì tiếp? Vì sao cách đó phù hợp?",
      "example": "Nhóm chọn hỏi 3 bạn về lần gần nhất mua bữa trưa vì làm được ngay. Chưa chọn quảng cáo thêm vì chưa biết vì sao các bạn ít mua."
    },
    {
      "id": "learn",
      "name": "HỌC · Hiểu bằng lời mình",
      "minute": "100-120 phút",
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
      "title": "Mở chủ đề: AI bật điều gì?",
      "time": "0-10 phút",
      "color": "#5546d7",
      "steps": "Sân chơi. Cho 60 giây nghĩ cá nhân, 2 phút trao đổi cặp, mời 2-3 ý. Chưa mở AI.\nCâu dẫn: Chào các bạn. Chủ đề hôm nay là “AI On. Bật tư duy kinh doanh, làm chủ cách học”. Cuối buổi, tôi muốn nghe hai điều từ chính các bạn: mình đã nhìn vấn đề khác đi thế nào, và đã làm gì để hiểu một nội dung rõ hơn."
    },
    {
      "title": "Làm mẫu: từ đoán sang hỏi",
      "time": "10-25 phút",
      "color": "#5546d7",
      "steps": "Chiếu ví dụ tĩnh được ghi rõ giả lập. Minh họa ba thao tác: ghi ý mình, xem mẫu hỏi AI, chọn câu muốn hỏi người mua. Nếu demo AI trực tiếp, dùng phòng thử riêng.\nCâu dẫn: Tôi đoán do giá nên định giảm thêm. Nhưng đó mới là suy nghĩ của tôi, chưa phải nguyên nhân đã biết. Tôi ghi “lúc đầu tôi đoán do giá”."
    },
    {
      "title": "Vào nhóm và nhận tình huống",
      "time": "25-35 phút",
      "color": "#5546d7",
      "steps": "Tạo phòng chính mới, chiếu QR. Một thiết bị mỗi nhóm. Nhập mã, chọn nhóm, bấm Vào thực hành. Mở phần chia việc nếu cần.\nCâu dẫn: Mỗi nhóm dùng một thiết bị để gửi AI. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ; các bạn còn lại góp ý. Lát nữa mình đổi người thao tác."
    },
    {
      "title": "BẬT: nhìn ra vấn đề",
      "time": "35-55 phút",
      "color": "#5546d7",
      "steps": "3 phút nghĩ và chọn nguyên nhân ban đầu; 7 phút gửi một câu mẫu và đọc; 5 phút chọn câu hỏi; 5 phút lưu và chia sẻ. Nhắc phân biệt giả thuyết với thông tin thật.\nCâu dẫn: Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý: giá, món, chờ lâu, vị trí hoặc chưa đủ thông tin. Bấm lựa chọn có sẵn rồi sửa nếu muốn. Đó là suy nghĩ trước AI."
    },
    {
      "title": "Nghe người mua: hỏi một bạn",
      "time": "55-70 phút",
      "color": "#5546d7",
      "steps": "Mỗi người hỏi một bạn bên cạnh bằng câu đã chọn, đổi lượt. Không cần ghép vòng. 6 phút hỏi, 5 phút nhóm kể lại, 4 phút chia sẻ. Ghi một câu nghe thật, không nhập tên.\nCâu dẫn: Hãy dùng câu nhóm chọn để hỏi một bạn bên cạnh về lần mua thật. Người trả lời chỉ kể trải nghiệm mình, không phải đóng vai để xác nhận ý tưởng của nhóm."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "70-80 phút",
      "color": "#5546d7",
      "steps": "Nghỉ 10 phút. Đổi người thao tác và chia sẻ. Hỗ trợ nhóm chưa lưu BẬT, không yêu cầu viết dài.\nCâu dẫn: Mình nghỉ mười phút nhé. Khi quay lại, đổi người thao tác và người chia sẻ. Mỗi bạn giữ lại một điều vừa nghe khác với điều mình đoán."
    },
    {
      "title": "NGHĨ: tự chọn cách làm",
      "time": "80-100 phút",
      "color": "#5546d7",
      "steps": "3 phút tự chọn việc trước AI, 7 phút dùng mẫu và đọc, 5 phút chọn có lý do, 5 phút lưu và trao đổi. Điều nghe được có thể nhập thêm, không bắt buộc.\nCâu dẫn: Nếu chưa hỏi AI, nhóm muốn làm gì tiếp? Ghi một ý ngắn, ví dụ hỏi thêm vài bạn hoặc quan sát giờ trưa. Có thể ghi chưa biết cần làm gì."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "100-120 phút",
      "color": "#5546d7",
      "steps": "3 phút chọn nội dung và ghi hiểu ban đầu; 5 phút đọc gợi ý; 4 phút đóng AI kể theo cặp; 4 phút ví dụ mới; 4 phút lưu. Không bắt buộc biết nội dung từ trước.\nCâu dẫn: Bây giờ chuyển sang vế “làm chủ cách học”. Chọn một nội dung các bạn đang học mà còn chưa rõ. Nếu chưa nghĩ ra, dùng mẫu “nhu cầu khách hàng”. Có thể chọn mục tiêu SMART, làm việc nhóm hoặc chủ đề môn học của mình."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "120-140 phút",
      "color": "#5546d7",
      "steps": "Sân khấu hiển thị hai phần: tư duy kinh doanh và cách học. Mỗi nhóm 1 phút, nhóm nghe góp một câu thân thiện. Dành thời gian nối lại chủ đề, không chấm hạng.\nCâu dẫn: Mỗi nhóm có một phút theo ba câu: “Lúc đầu nhóm nghĩ... Sau khi hỏi và nghe, nhóm chọn... vì... Khi học, nhóm đã hiểu rõ hơn... bằng ví dụ...”."
    },
    {
      "title": "AI On: mang cách nghĩ và cách học về",
      "time": "140-150 phút",
      "color": "#5546d7",
      "steps": "Phiếu ra về: lúc đầu nghĩ gì, bây giờ hiểu gì, một cách hỏi sẽ dùng tiếp. Chia sẻ tự nguyện. Giơ tay chọn chủ đề tiếp, tải tổng hợp rồi đóng phòng.\nCâu dẫn: Trước khi kết thúc, mỗi bạn ghi một thay đổi trong cách nhìn vấn đề và một cách học sẽ thử lại. Ví dụ “Trước khi tìm giải pháp, em sẽ hỏi người gặp vấn đề” và “Khi chưa hiểu, em sẽ xin ví dụ rồi thử kể lại”."
    }
  ],
  "speech": [
    {
      "title": "Mở chủ đề: AI bật điều gì?",
      "time": "0-10 phút",
      "cue": "Sân chơi. Cho 60 giây nghĩ cá nhân, 2 phút trao đổi cặp, mời 2-3 ý. Chưa mở AI.",
      "text": "Chào các bạn. Chủ đề hôm nay là “AI On. Bật tư duy kinh doanh, làm chủ cách học”. Cuối buổi, tôi muốn nghe hai điều từ chính các bạn: mình đã nhìn vấn đề khác đi thế nào, và đã làm gì để hiểu một nội dung rõ hơn.\nMột quán gần trường giảm giá nhưng vẫn ít sinh viên mua. Nếu là bạn, bạn nghĩ vì sao? Mỗi người tự nghĩ một ý trong sáu mươi giây rồi kể cho người bên cạnh. Chưa cần AI.\n[Mời các ý: giá, món, chờ lâu, vị trí hoặc chưa đủ thông tin. Không công bố đáp án.]\nNhững ý này là điều mình đang đoán. Hôm nay mình sẽ thử tìm xem cần hỏi gì trước khi chọn giải pháp. AI giúp mở thêm góc nhìn; quyền chọn vẫn ở mình."
    },
    {
      "title": "Làm mẫu: từ đoán sang hỏi",
      "time": "10-25 phút",
      "cue": "Chiếu ví dụ tĩnh được ghi rõ giả lập. Minh họa ba thao tác: ghi ý mình, xem mẫu hỏi AI, chọn câu muốn hỏi người mua. Nếu demo AI trực tiếp, dùng phòng thử riêng.",
      "text": "Tôi đoán do giá nên định giảm thêm. Nhưng đó mới là suy nghĩ của tôi, chưa phải nguyên nhân đã biết. Tôi ghi “lúc đầu tôi đoán do giá”.\nTôi dùng câu hỏi có sẵn để nhờ AI mở thêm góc nhìn. Ví dụ giả lập: AI nhắc có thể món chưa phù hợp hoặc giờ trưa chờ lâu. Tôi chưa biết có đúng không, nên chọn hỏi “Lần gần nhất bạn chọn quán khác là vì điều gì?”.\nTôi ghi “bây giờ muốn hỏi về lần mua thật vì giảm giá có thể chưa giải quyết đúng bất tiện”. Như vậy điều thay đổi nằm ở cách tôi hiểu vấn đề, không phải tôi có câu trả lời dài hơn.\nTrong app, mỗi lượt chỉ cần ghi một ý của mình, gửi câu mẫu, rồi ghi một câu sau khi đọc. Các bạn được nói chưa biết và được giữ lựa chọn ban đầu nếu có lý do."
    },
    {
      "title": "Vào nhóm và nhận tình huống",
      "time": "25-35 phút",
      "cue": "Tạo phòng chính mới, chiếu QR. Một thiết bị mỗi nhóm. Nhập mã, chọn nhóm, bấm Vào thực hành. Mở phần chia việc nếu cần.",
      "text": "Mỗi nhóm dùng một thiết bị để gửi AI. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ; các bạn còn lại góp ý. Lát nữa mình đổi người thao tác.\nTình huống đã có sẵn, không phải tự nghĩ dự án. Các bạn quét QR, chọn nhóm rồi vào chặng BẬT. Chưa cần bấm gửi: mỗi người nói ý mình trước, nhóm mới chọn một ý ghi vào ô đầu.\nBạn chưa biết thì ghi “chưa đủ thông tin”. Không có điểm thi ở đây; tôi muốn nghe lý do của nhóm và điều nhóm cần tìm hiểu."
    },
    {
      "title": "BẬT: nhìn ra vấn đề",
      "time": "35-55 phút",
      "cue": "3 phút nghĩ và chọn nguyên nhân ban đầu; 7 phút gửi một câu mẫu và đọc; 5 phút chọn câu hỏi; 5 phút lưu và chia sẻ. Nhắc phân biệt giả thuyết với thông tin thật.",
      "text": "Mỗi người nghĩ một nguyên nhân, nhóm chọn một ý: giá, món, chờ lâu, vị trí hoặc chưa đủ thông tin. Bấm lựa chọn có sẵn rồi sửa nếu muốn. Đó là suy nghĩ trước AI.\nBây giờ đọc câu mẫu và gửi một lần. AI đưa ra khả năng nào khác? Khả năng đó cần hỏi ai, hỏi điều gì mới rõ hơn?\nNhóm chọn một câu muốn hỏi người mua và ghi lý do. Ví dụ: “Hỏi lần gần nhất bạn chọn quán khác vì muốn nghe nguyên nhân từ trải nghiệm thật”. Không cần chọn nguyên nhân đúng ngay.\nNếu AI khẳng định chắc nguyên nhân mà chưa có thông tin, mình đánh dấu chưa chắc. Câu hỏi tiếp theo là cách mình kiểm tra điều đó.\nKhi bắt đầu từ điều người mua đang gặp, thay vì vội bán thêm hoặc giảm giá, mình đang bật tư duy kinh doanh. Bấm Lưu để giữ ý lúc đầu và câu nhóm vừa chọn."
    },
    {
      "title": "Nghe người mua: hỏi một bạn",
      "time": "55-70 phút",
      "cue": "Mỗi người hỏi một bạn bên cạnh bằng câu đã chọn, đổi lượt. Không cần ghép vòng. 6 phút hỏi, 5 phút nhóm kể lại, 4 phút chia sẻ. Ghi một câu nghe thật, không nhập tên.",
      "text": "Hãy dùng câu nhóm chọn để hỏi một bạn bên cạnh về lần mua thật. Người trả lời chỉ kể trải nghiệm mình, không phải đóng vai để xác nhận ý tưởng của nhóm.\nVí dụ giả lập: bạn nói “Mình chọn quán khác vì giờ trưa bên này chờ lâu”. Điều mình nghe được là trải nghiệm của một người, chưa phải kết luận cho mọi sinh viên.\nVề nhóm, ghi một điều vừa nghe, tách khỏi ý mình suy ra. Nếu câu trả lời không giống dự đoán ban đầu thì đó là điều đáng chú ý, không phải nhóm làm sai.\nTôi sẽ hỏi: thông tin nào khiến nhóm muốn nghĩ lại? Nếu vẫn giữ ý cũ, nhóm cần nghe thêm gì?"
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "70-80 phút",
      "cue": "Nghỉ 10 phút. Đổi người thao tác và chia sẻ. Hỗ trợ nhóm chưa lưu BẬT, không yêu cầu viết dài.",
      "text": "Mình nghỉ mười phút nhé. Khi quay lại, đổi người thao tác và người chia sẻ. Mỗi bạn giữ lại một điều vừa nghe khác với điều mình đoán."
    },
    {
      "title": "NGHĨ: tự chọn cách làm",
      "time": "80-100 phút",
      "cue": "3 phút tự chọn việc trước AI, 7 phút dùng mẫu và đọc, 5 phút chọn có lý do, 5 phút lưu và trao đổi. Điều nghe được có thể nhập thêm, không bắt buộc.",
      "text": "Nếu chưa hỏi AI, nhóm muốn làm gì tiếp? Ghi một ý ngắn, ví dụ hỏi thêm vài bạn hoặc quan sát giờ trưa. Có thể ghi chưa biết cần làm gì.\nNhập một điều vừa nghe nếu muốn rồi gửi câu mẫu. Trong những gợi ý AI đưa, cách nào nhóm làm được và giúp hiểu thêm điều quan trọng?\nVí dụ nhóm chọn hỏi ba bạn về lần mua bữa trưa gần nhất vì dễ làm. Nhóm chưa chọn quảng cáo thêm vì còn chưa rõ nguyên nhân. Đây là ví dụ, không phải đáp án bắt buộc.\nĐược giữ lựa chọn cũ, đổi lựa chọn hoặc chưa chọn được. Điều tôi muốn nghe là vì sao. Nhóm nào chọn khác AI có thể chia sẻ lý do không?\nKhi cân nhắc thời gian, người thực hiện và điều muốn tìm hiểu, các bạn đang tự quyết định. AI có thể đưa phương án; trách nhiệm chọn vẫn ở mình."
    },
    {
      "title": "HỌC: hiểu bằng lời mình",
      "time": "100-120 phút",
      "cue": "3 phút chọn nội dung và ghi hiểu ban đầu; 5 phút đọc gợi ý; 4 phút đóng AI kể theo cặp; 4 phút ví dụ mới; 4 phút lưu. Không bắt buộc biết nội dung từ trước.",
      "text": "Bây giờ chuyển sang vế “làm chủ cách học”. Chọn một nội dung các bạn đang học mà còn chưa rõ. Nếu chưa nghĩ ra, dùng mẫu “nhu cầu khách hàng”. Có thể chọn mục tiêu SMART, làm việc nhóm hoặc chủ đề môn học của mình.\nTrước khi gửi, viết một câu: hiện nhóm hiểu gì, hoặc đang mắc ở đâu? “Em chưa phân biệt được...” là một điểm bắt đầu tốt.\nChọn cách nhờ AI giải thích: dễ hiểu hơn, cho ví dụ hoặc hỏi một câu vận dụng. Câu hỏi đã có sẵn; chọn xong gửi một lần.\nĐọc xong, đóng phần gợi ý. Mỗi người kể lại một ý cho người bên cạnh rồi nghĩ ví dụ khác ví dụ AI. Nếu chưa kể được, ghi chỗ mình còn chưa hiểu, không cần chép một câu cho đủ.\nVí dụ với nhu cầu khách hàng: “Bạn chọn quán gần để kịp vào lớp; món ăn là một cách đáp ứng nhu cầu đó”. Với nội dung môn học khác, các bạn đối chiếu thêm tài liệu môn học.\nLàm chủ cách học là biết mình cần hiểu gì, chọn cách hỏi và tự kiểm tra bằng cách dùng lại kiến thức. Bây giờ ghi một điều hiểu rõ hơn hoặc điều cần học tiếp."
    },
    {
      "title": "Nhìn lại: nghĩ khác, học khác",
      "time": "120-140 phút",
      "cue": "Sân khấu hiển thị hai phần: tư duy kinh doanh và cách học. Mỗi nhóm 1 phút, nhóm nghe góp một câu thân thiện. Dành thời gian nối lại chủ đề, không chấm hạng.",
      "text": "Mỗi nhóm có một phút theo ba câu: “Lúc đầu nhóm nghĩ... Sau khi hỏi và nghe, nhóm chọn... vì... Khi học, nhóm đã hiểu rõ hơn... bằng ví dụ...”.\nVí dụ giả lập: “Lúc đầu nhóm nghĩ quán cần giảm giá thêm. Bây giờ nhóm muốn hỏi trải nghiệm chờ món vì chưa biết giá có phải nguyên nhân. Nhóm chọn hỏi ba bạn trước khi nghĩ quảng cáo. Khi học, nhóm tự giải thích nhu cầu khách hàng bằng việc bạn cần kịp vào lớp”.\nNhóm nghe có thể hỏi “Vì sao bạn chọn?” hoặc “Bạn kể ví dụ khác được không?”. Mình không tìm nhóm giỏi nhất; mình nhìn xem cách nghĩ và cách học đã thay đổi thế nào.\nTôi ghi nhận nhóm tự đặt câu hỏi, giữ quan điểm có lý do hoặc nhận ra điều chưa hiểu. Đó là những dấu hiệu mình đang cầm lái khi dùng AI."
    },
    {
      "title": "AI On: mang cách nghĩ và cách học về",
      "time": "140-150 phút",
      "cue": "Phiếu ra về: lúc đầu nghĩ gì, bây giờ hiểu gì, một cách hỏi sẽ dùng tiếp. Chia sẻ tự nguyện. Giơ tay chọn chủ đề tiếp, tải tổng hợp rồi đóng phòng.",
      "text": "Trước khi kết thúc, mỗi bạn ghi một thay đổi trong cách nhìn vấn đề và một cách học sẽ thử lại. Ví dụ “Trước khi tìm giải pháp, em sẽ hỏi người gặp vấn đề” và “Khi chưa hiểu, em sẽ xin ví dụ rồi thử kể lại”.\nBạn nào thấy chưa thay đổi cũng có thể ghi câu mình còn đang nghĩ. Mục tiêu là biết mình đang ở đâu, không phải viết một câu tổng kết hay.\nVới chủ đề “AI On. Bật tư duy kinh doanh, làm chủ cách học”, hôm nay mình đã thử: hiểu vấn đề trước, tự chọn có lý do và tự giải thích điều vừa học. AI mở thêm góc nhìn, còn mình vẫn là người nghĩ và học.\nCảm ơn các bạn đã cùng trao đổi. Nếu có buổi tiếp, các bạn muốn tìm hiểu marketing, kiểm chứng ý tưởng hay dùng AI để học và làm việc nhóm? Mình giơ tay chọn để nội dung sau đi từ nhu cầu thật của các bạn."
    }
  ]
};
