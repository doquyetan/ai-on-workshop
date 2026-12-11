/* Phiên bản nhập môn cho sinh viên năm nhất. */
const WORKSHOP = {
  "version": "beginner-v1",
  "title": "AI On. Bật tư duy kinh doanh, làm chủ cách học",
  "premise": "Câu lạc bộ muốn tìm hiểu việc chuẩn bị bữa sáng đặt trước cho sinh viên có tiết sớm. Trước khi làm, cả phòng cùng tìm hiểu các bạn thường ăn sáng thế nào và điều gì khiến các bạn bất tiện.",
  "roles": [
    "Một bạn thao tác",
    "Một bạn đọc",
    "Một bạn ghi",
    "Một bạn chia sẻ; các bạn còn lại cùng góp ý"
  ],
  "criteria": [
    [
      "Dám hỏi",
      "Gửi được một câu hỏi; được dùng mẫu."
    ],
    [
      "Biết chọn",
      "Chọn một gợi ý và nói một lý do đơn giản."
    ],
    [
      "Tự nói lại",
      "Kể một điều vừa hiểu bằng lời mình; chưa hiểu thì hỏi tiếp."
    ]
  ],
  "stages": [
    {
      "id": "solve",
      "name": "Lượt 1 · Hỏi thử",
      "minute": "35-55 phút",
      "task": "Đọc câu hỏi có sẵn. Bạn có thể sửa một chi tiết rồi gửi AI. Chọn một câu muốn hỏi bạn bên cạnh.",
      "prompt": "Chúng tôi là sinh viên năm nhất. Câu lạc bộ muốn tìm hiểu việc chuẩn bị bữa sáng đặt trước cho các bạn có tiết sớm. Hãy gợi ý 3 câu hỏi đơn giản để hỏi các bạn về thói quen ăn sáng. Mỗi câu ngắn, dễ nói, không dùng thuật ngữ.",
      "choice": "Nhóm chọn câu hỏi nào? Vì sao?",
      "example": "Nhóm chọn hỏi “Sáng nay bạn ăn sáng thế nào?” vì bạn dễ kể chuyện thật."
    },
    {
      "id": "validate",
      "name": "Lượt 2 · Chọn điều phù hợp",
      "minute": "80-100 phút",
      "task": "Kể một điều vừa nghe từ bạn bên cạnh, nếu có. Gửi câu hỏi mẫu rồi chọn một cách làm vừa sức.",
      "prompt": "Dựa vào điều nhóm vừa nghe về bữa sáng, gợi ý 3 việc nhỏ mà sinh viên năm nhất có thể làm để tìm hiểu nhu cầu bữa sáng đặt trước. Chưa cần bán hàng, tính vốn hay lập kế hoạch. Mỗi việc một câu, giải thích ngắn vì sao hữu ích.",
      "choice": "Nhóm muốn thử việc nào? Vì sao?",
      "example": "Nhóm chọn hỏi thêm 3 bạn có tiết sớm vì nhóm vẫn chưa biết các bạn muốn nhận bữa sáng lúc nào."
    },
    {
      "id": "learn",
      "name": "Lượt 3 · Hiểu rồi nói lại",
      "minute": "100-120 phút",
      "task": "Chọn một cách nhờ AI giải thích. Đọc xong, thử nói lại một ý bằng lời mình. Chưa hiểu thì ghi điều muốn hỏi tiếp.",
      "prompt": "Tôi là sinh viên năm nhất, lần đầu tìm hiểu kinh doanh. Giải thích “nhu cầu của khách hàng” bằng ví dụ bữa sáng đặt trước của câu lạc bộ. Dùng lời đơn giản, tối đa 3 ý ngắn. Kết thúc bằng một câu hỏi dễ để tôi thử trả lời; chưa kèm đáp án.",
      "choice": "Nhóm hiểu được điều gì? Nói lại một câu bằng lời mình.",
      "example": "Theo nhóm, muốn biết nhu cầu thì nên hỏi bạn đang gặp bất tiện gì, không chỉ đoán bạn sẽ thích món mình định bán."
    }
  ],
  "blocks": [
    {
      "title": "Chuẩn bị và cách hỗ trợ người mới",
      "time": "Trước chương trình",
      "color": "#626779",
      "steps": "Một tình huống chung về bữa sáng đặt trước. Không yêu cầu bỏ tiền, tính hòa vốn hoặc xử lý biến cố.\nLàm mẫu bằng ví dụ tĩnh; nếu demo AI thật dùng phòng thử riêng. Tạo phòng chính mới để mỗi nhóm đủ 3 lượt.\nMỗi lượt chỉ lưu hai câu: nhóm chọn/hiểu gì và muốn hỏi thêm gì. Chấp nhận chưa biết, không ép đáp án.\nMất mạng: dùng ví dụ tĩnh được ghi rõ giả lập, trao đổi trên giấy. Nhóm bí: đọc câu mẫu rồi mời sửa một chi tiết."
    },
    {
      "title": "Bắt sóng",
      "time": "0-10 phút",
      "color": "#5546d7",
      "steps": "Sân chơi > Bắt sóng. 2 phút tự nghĩ, 3 phút nói theo cặp, mời 2-3 chia sẻ. Chưa cần mở Bàn nhóm.\nLời gợi ý: Chào các bạn. Chủ đề hôm nay là “AI On. Bật tư duy kinh doanh, làm chủ cách học”. Hôm nay mình làm quen từng bước. Các bạn chưa từng dùng AI vẫn có thể làm cùng."
    },
    {
      "title": "Xem tôi làm mẫu",
      "time": "10-25 phút",
      "color": "#5546d7",
      "steps": "Chiếu chặng Làm mẫu, dùng ví dụ tĩnh trước để không mất lượt phòng chính. Nếu muốn demo AI trực tiếp, tạo phòng thử riêng rồi quay lại phòng chính.\nLời gợi ý: Cả phòng cùng một tình huống nhé: câu lạc bộ muốn tìm hiểu bữa sáng đặt trước cho sinh viên có tiết sớm. Chúng ta chưa cần bán gì, chỉ tìm hiểu các bạn đang ăn sáng thế nào."
    },
    {
      "title": "Vào bàn nhóm",
      "time": "25-35 phút",
      "color": "#5546d7",
      "steps": "Quản lý phòng > tạo phòng chính > chiếu QR. 5 nhóm, mỗi nhóm 6 người, một thiết bị gửi AI. Mở Bàn nhóm, nhập mã phòng và chọn nhóm; bấm Bắt đầu hỏi thử.\nLời gợi ý: Bây giờ chúng ta làm cùng. Mỗi nhóm dùng một điện thoại hoặc laptop để gửi. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ; những bạn còn lại cùng góp ý. Lát nữa mình đổi vai."
    },
    {
      "title": "Lượt 1: hỏi thử",
      "time": "35-55 phút",
      "color": "#5546d7",
      "steps": "Làm cùng từng thao tác trong Bàn nhóm. Câu hỏi đã có sẵn. Dành 5 phút hướng dẫn, 8 phút gửi và đọc, 7 phút viết hai câu và lưu.\nLời gợi ý: Các bạn nhìn câu hỏi đang có sẵn. Nhóm có thể giữ nguyên, hoặc sửa một chi tiết như “các bạn có tiết lúc 7 giờ”. Sau đó bấm “Gửi câu hỏi cho AI” một lần."
    },
    {
      "title": "Hỏi bạn bên cạnh",
      "time": "55-70 phút",
      "color": "#5546d7",
      "steps": "Mỗi người hỏi một bạn bằng câu nhóm chọn, sau đó đổi lượt. 6 phút hỏi và nghe, 5 phút kể lại cho nhóm, 4 phút chia sẻ. Không phỏng vấn vòng phức tạp.\nLời gợi ý: Bây giờ dùng câu vừa chọn để hỏi một bạn bên cạnh. Mỗi người đều có lượt hỏi và lượt trả lời. Người nghe cố gắng nghe hết câu chuyện, chưa cần giới thiệu ý tưởng bán hàng."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "70-80 phút",
      "color": "#5546d7",
      "steps": "Nghỉ 10 phút. Đổi người thao tác và người chia sẻ. Kiểm tra nhóm nào chưa lưu lượt 1; hỗ trợ thao tác, không ép viết dài.\nLời gợi ý: Chúng ta nghỉ mười phút nhé. Khi quay lại, bạn thao tác và bạn chia sẻ đổi vai với bạn khác. Mỗi bạn chỉ cần nhớ một điều vừa nghe, không phải thuộc câu trả lời AI."
    },
    {
      "title": "Lượt 2: chọn điều phù hợp",
      "time": "80-100 phút",
      "color": "#5546d7",
      "steps": "Bấm Sang lượt tiếp theo. Ô ghi điều vừa nghe là tùy chọn. Câu hỏi mẫu đã có sẵn; gửi một lượt, chọn một việc nhỏ và ghi một lý do.\nLời gợi ý: Ở lượt hai, nhóm có thể ghi một câu vừa nghe, chẳng hạn “Có bạn thường mang bánh từ nhà”. Nếu chưa ghi kịp thì để trống cũng được. Mình không phải chọn biến cố hay tính ngân sách."
    },
    {
      "title": "Lượt 3: hiểu rồi nói lại",
      "time": "100-120 phút",
      "color": "#5546d7",
      "steps": "Bấm Sang lượt tiếp theo. Chọn một trong ba cách giải thích trước khi gửi: đơn giản hơn, cho ví dụ, hỏi một câu dễ. Ba nút chỉ đổi câu hỏi, không tự gửi và không cộng lượt.\nLời gợi ý: Lượt này mình dùng AI để học một điều nhỏ: “nhu cầu của khách hàng”. Nếu muốn dễ hơn, bấm “Giải thích đơn giản hơn”. Nếu thích tình huống cụ thể, chọn “Cho ví dụ”. Muốn tự thử, chọn “Hỏi tôi một câu dễ”. Chọn xong mới gửi một lần."
    },
    {
      "title": "Chia sẻ một phút",
      "time": "120-140 phút",
      "color": "#5546d7",
      "steps": "Sân khấu. Mỗi nhóm khoảng 1 phút theo mẫu, không chất vấn. Mời nhóm khác nói một điều thấy hữu ích hoặc một câu hỏi thân thiện. Ghi nhận bằng lời, không xếp hạng.\nLời gợi ý: Mỗi nhóm chia sẻ khoảng một phút: “Nhóm đã hỏi AI… Nhóm chọn… vì… Nhóm hiểu thêm…”. Không cần slide hoặc bài thuyết trình dài."
    },
    {
      "title": "Mang một việc nhỏ về",
      "time": "140-150 phút",
      "color": "#5546d7",
      "steps": "Phiếu ra về: một điều hiểu thêm, một việc muốn thử, chủ đề tiếp. Lưu riêng trên thiết bị, chia sẻ tự nguyện. Tải tổng hợp rồi đóng phòng.\nLời gợi ý: Mỗi bạn ghi một điều hôm nay hiểu thêm và một việc muốn thử. Ví dụ: “Lần tới em sẽ nhờ AI cho ví dụ khi chưa hiểu một khái niệm”. Nếu đang dùng chung máy thì viết giấy hoặc dùng thiết bị riêng."
    }
  ],
  "speech": [
    {
      "title": "Bắt sóng",
      "time": "0-10 phút",
      "cue": "Sân chơi > Bắt sóng. 2 phút tự nghĩ, 3 phút nói theo cặp, mời 2-3 chia sẻ. Chưa cần mở Bàn nhóm.",
      "text": "Chào các bạn. Chủ đề hôm nay là “AI On. Bật tư duy kinh doanh, làm chủ cách học”. Hôm nay mình làm quen từng bước. Các bạn chưa từng dùng AI vẫn có thể làm cùng.\nBạn đã từng nhờ AI việc gì chưa? Nếu chưa, bạn muốn thử nhờ nó việc gì? Kể cho người bên cạnh một việc gần đây nhé.\n[Cho nói theo cặp, mời vài chia sẻ.]\nHôm nay mình chỉ cần làm được ba việc: gửi một câu hỏi, chọn một gợi ý có lý do và nói lại một điều vừa hiểu. Mình được dùng mẫu, được hỏi lại và được nói “em chưa biết”."
    },
    {
      "title": "Xem tôi làm mẫu",
      "time": "10-25 phút",
      "cue": "Chiếu chặng Làm mẫu, dùng ví dụ tĩnh trước để không mất lượt phòng chính. Nếu muốn demo AI trực tiếp, tạo phòng thử riêng rồi quay lại phòng chính.",
      "text": "Cả phòng cùng một tình huống nhé: câu lạc bộ muốn tìm hiểu bữa sáng đặt trước cho sinh viên có tiết sớm. Chúng ta chưa cần bán gì, chỉ tìm hiểu các bạn đang ăn sáng thế nào.\nTôi chưa biết viết câu hỏi cho AI nên dùng mẫu có sẵn: “Hãy gợi ý 3 câu hỏi đơn giản để hỏi các bạn về thói quen ăn sáng”. Tôi sửa “sinh viên” thành “các bạn có tiết sớm” để rõ hơn.\nVí dụ AI có thể gợi ý: “Sáng nay bạn ăn sáng thế nào?”, “Lúc mua bữa sáng có điều gì bất tiện?” và “Bạn thường có bao nhiêu thời gian trước tiết học?”. Đây là ví dụ soạn sẵn để mình nhìn cách làm; kết quả thật có thể khác.\nTôi chọn câu đầu vì ai cũng có thể kể. Tôi ghi: “Nhóm chọn hỏi sáng nay bạn ăn sáng thế nào vì dễ bắt đầu”. Tôi còn muốn hỏi xem bạn thường ăn ở đâu. Vậy là xong một lượt.\nBạn nào có thể nhắc lại tôi vừa làm những bước gì? Đúng rồi: đọc mẫu, sửa một chi tiết nếu muốn, gửi, đọc rồi chọn."
    },
    {
      "title": "Vào bàn nhóm",
      "time": "25-35 phút",
      "cue": "Quản lý phòng > tạo phòng chính > chiếu QR. 5 nhóm, mỗi nhóm 6 người, một thiết bị gửi AI. Mở Bàn nhóm, nhập mã phòng và chọn nhóm; bấm Bắt đầu hỏi thử.",
      "text": "Bây giờ chúng ta làm cùng. Mỗi nhóm dùng một điện thoại hoặc laptop để gửi. Một bạn thao tác, một bạn đọc, một bạn ghi, một bạn chia sẻ; những bạn còn lại cùng góp ý. Lát nữa mình đổi vai.\nCác bạn quét QR, chọn đúng số nhóm rồi bấm “Bắt đầu hỏi thử”. Tình huống và câu hỏi đã được điền sẵn. Chưa cần tự nghĩ đề bài hoặc học công thức prompt.\nBạn nào chưa vào được giơ tay, mình đi cùng từng bước. Nhóm xong sớm giúp bạn thao tác; chưa cần bấm gửi nhiều lần. Mỗi nhóm có ba lượt, một lượt cho mỗi hoạt động."
    },
    {
      "title": "Lượt 1: hỏi thử",
      "time": "35-55 phút",
      "cue": "Làm cùng từng thao tác trong Bàn nhóm. Câu hỏi đã có sẵn. Dành 5 phút hướng dẫn, 8 phút gửi và đọc, 7 phút viết hai câu và lưu.",
      "text": "Các bạn nhìn câu hỏi đang có sẵn. Nhóm có thể giữ nguyên, hoặc sửa một chi tiết như “các bạn có tiết lúc 7 giờ”. Sau đó bấm “Gửi câu hỏi cho AI” một lần.\nTrong lúc chờ, mỗi bạn nghĩ mình hay ăn sáng ở đâu. Có kết quả rồi thì một bạn đọc cho nhóm. Nhóm chọn một câu muốn dùng để hỏi bạn bên cạnh; chỉ cần nói vì sao trong một câu.\nVí dụ: “Nhóm chọn hỏi sáng nay bạn ăn sáng thế nào vì bạn dễ kể”. Ở ô thứ hai, ghi điều muốn hỏi thêm. “Chưa biết, muốn nghe thêm ví dụ” cũng được.\nBấm “Lưu câu trả lời của nhóm”. Các bạn vừa dùng AI để có điểm bắt đầu. Mình vẫn cần nghe câu trả lời thật của người khác."
    },
    {
      "title": "Hỏi bạn bên cạnh",
      "time": "55-70 phút",
      "cue": "Mỗi người hỏi một bạn bằng câu nhóm chọn, sau đó đổi lượt. 6 phút hỏi và nghe, 5 phút kể lại cho nhóm, 4 phút chia sẻ. Không phỏng vấn vòng phức tạp.",
      "text": "Bây giờ dùng câu vừa chọn để hỏi một bạn bên cạnh. Mỗi người đều có lượt hỏi và lượt trả lời. Người nghe cố gắng nghe hết câu chuyện, chưa cần giới thiệu ý tưởng bán hàng.\nVí dụ bạn nói: “Mình hay ăn ở nhà, hôm có tiết sớm thì mang bánh theo”. Mình có thể hỏi thêm: “Cách đó có điều gì bất tiện không?”. Không nhất thiết bạn nào cũng cần một dịch vụ mới.\nVề nhóm, mỗi người kể lại một điều vừa nghe, không ghi tên hay thông tin riêng tư. Nhóm chọn một điều đáng nhớ, ví dụ “Có bạn thường mang bữa sáng từ nhà”. Lát nữa mình có thể nhập câu đó ở lượt hai.\nKhi mình hỏi người dùng đang sống và làm việc thế nào, đó là một bước tìm hiểu khách hàng. Mình vừa làm được bước đầu rồi."
    },
    {
      "title": "Nghỉ và đổi vai",
      "time": "70-80 phút",
      "cue": "Nghỉ 10 phút. Đổi người thao tác và người chia sẻ. Kiểm tra nhóm nào chưa lưu lượt 1; hỗ trợ thao tác, không ép viết dài.",
      "text": "Chúng ta nghỉ mười phút nhé. Khi quay lại, bạn thao tác và bạn chia sẻ đổi vai với bạn khác. Mỗi bạn chỉ cần nhớ một điều vừa nghe, không phải thuộc câu trả lời AI."
    },
    {
      "title": "Lượt 2: chọn điều phù hợp",
      "time": "80-100 phút",
      "cue": "Bấm Sang lượt tiếp theo. Ô ghi điều vừa nghe là tùy chọn. Câu hỏi mẫu đã có sẵn; gửi một lượt, chọn một việc nhỏ và ghi một lý do.",
      "text": "Ở lượt hai, nhóm có thể ghi một câu vừa nghe, chẳng hạn “Có bạn thường mang bánh từ nhà”. Nếu chưa ghi kịp thì để trống cũng được. Mình không phải chọn biến cố hay tính ngân sách.\nCâu hỏi mẫu nhờ AI gợi ý ba việc nhỏ để tìm hiểu thêm. Ví dụ AI có thể đề xuất hỏi thêm vài bạn, ghi giờ các bạn muốn nhận bữa sáng hoặc xem cách các bạn đang mua.\nNhóm chọn một việc vừa sức. “Nhóm chọn hỏi thêm ba bạn có tiết sớm vì muốn biết giờ nhận phù hợp” là một câu trả lời đủ rõ. Nếu gợi ý chưa phù hợp, có thể ghi “Nhóm chưa chọn được, muốn một ví dụ dễ hơn”.\nĐiền điều muốn hỏi thêm rồi bấm lưu. Khi chọn việc nhóm làm được, mình đang cân nhắc nguồn lực: thời gian, số người và khả năng của mình. Chưa cần dùng thuật ngữ để làm được việc đó."
    },
    {
      "title": "Lượt 3: hiểu rồi nói lại",
      "time": "100-120 phút",
      "cue": "Bấm Sang lượt tiếp theo. Chọn một trong ba cách giải thích trước khi gửi: đơn giản hơn, cho ví dụ, hỏi một câu dễ. Ba nút chỉ đổi câu hỏi, không tự gửi và không cộng lượt.",
      "text": "Lượt này mình dùng AI để học một điều nhỏ: “nhu cầu của khách hàng”. Nếu muốn dễ hơn, bấm “Giải thích đơn giản hơn”. Nếu thích tình huống cụ thể, chọn “Cho ví dụ”. Muốn tự thử, chọn “Hỏi tôi một câu dễ”. Chọn xong mới gửi một lần.\nVí dụ: một bạn cần kịp vào lớp và không bị đói; bánh mì chỉ là một cách đáp ứng điều đó. AI đang giúp mình nhìn rõ điều người dùng cần. Ví dụ này không khẳng định mọi sinh viên đều cần giống nhau.\nSau khi đọc, thử đóng phần gợi ý và kể cho bạn bên cạnh một câu bằng lời mình. Nếu chưa nói lại được, ghi chỗ mình chưa hiểu. Nhóm không phải tính hòa vốn hoặc trả lời câu khó.\nGhi một điều hiểu được vào ô đầu, điều muốn hỏi tiếp vào ô sau rồi lưu. Đọc thấy quen và tự giải thích được có thể khác nhau; mình vừa thử kiểm tra cách học của mình."
    },
    {
      "title": "Chia sẻ một phút",
      "time": "120-140 phút",
      "cue": "Sân khấu. Mỗi nhóm khoảng 1 phút theo mẫu, không chất vấn. Mời nhóm khác nói một điều thấy hữu ích hoặc một câu hỏi thân thiện. Ghi nhận bằng lời, không xếp hạng.",
      "text": "Mỗi nhóm chia sẻ khoảng một phút: “Nhóm đã hỏi AI… Nhóm chọn… vì… Nhóm hiểu thêm…”. Không cần slide hoặc bài thuyết trình dài.\nVí dụ: “Nhóm nhờ AI gợi ý câu hỏi về ăn sáng. Nhóm chọn hỏi các bạn thường ăn sáng thế nào vì dễ kể. Sau khi nghe, nhóm biết có bạn mang đồ từ nhà nên muốn hỏi thêm trước khi nghĩ cách bán. Nhóm học rằng nên tìm hiểu điều người dùng cần”.\nNhóm nghe có thể nói một điều thấy hữu ích, hoặc hỏi “Bạn có thể kể ví dụ không?”. Mình không thi ai viết prompt hay nhất và không có bảng đúng sai.\nTôi ghi nhận những nhóm đã cùng tham gia, biết sửa câu hỏi cho rõ hoặc giải thích bằng lời mình. Nếu có quà, mình dùng để khuyến khích sự tham gia, không xếp hạng năng lực."
    },
    {
      "title": "Mang một việc nhỏ về",
      "time": "140-150 phút",
      "cue": "Phiếu ra về: một điều hiểu thêm, một việc muốn thử, chủ đề tiếp. Lưu riêng trên thiết bị, chia sẻ tự nguyện. Tải tổng hợp rồi đóng phòng.",
      "text": "Mỗi bạn ghi một điều hôm nay hiểu thêm và một việc muốn thử. Ví dụ: “Lần tới em sẽ nhờ AI cho ví dụ khi chưa hiểu một khái niệm”. Nếu đang dùng chung máy thì viết giấy hoặc dùng thiết bị riêng.\nCác bạn muốn buổi sau cùng làm nội dung marketing, tìm hiểu ý tưởng kinh doanh hay dùng AI để học và làm việc nhóm? Mình giơ tay chọn nhé.\nHôm nay các bạn đã gửi một câu hỏi, chọn một gợi ý và nói lại một điều vừa hiểu. Đó là điểm bắt đầu của việc làm chủ công cụ. Lần tới mình có thể thử thêm từng chút.\nCảm ơn các bạn đã cùng tham gia. Với chủ đề “AI On. Bật tư duy kinh doanh, làm chủ cách học”, tôi mong các bạn nhớ: hỏi cho rõ, chọn điều phù hợp và kể lại bằng lời mình."
    }
  ]
};
