# AI On. Bật tư duy kinh doanh, làm chủ cách học

Kịch bản BẬT - NGHĨ - HỌC, 150 phút, dành cho sinh viên năm nhất. Hai kết quả: hiểu vấn đề và tự chọn có lý do; biết cách tự kiểm tra điều vừa học.

- BẬT: quán gần trường giảm giá nhưng ít người mua. Nhóm ghi nguyên nhân đang đoán rồi chọn câu hỏi để tìm hiểu người mua.
- NGHĨ: ghi cách muốn làm trước AI, đọc gợi ý và tự chọn một việc vừa sức với lý do. Được giữ lựa chọn cũ.
- HỌC: chọn nội dung môn học hoặc dùng mẫu, ghi chỗ chưa rõ, nhờ AI giải thích rồi đóng gợi ý và tự kể bằng ví dụ khác.

Mỗi lượt có một ô nghĩ trước (được bấm mẫu hoặc ghi chưa biết), một câu hỏi sẵn, một câu sau AI và câu hỏi thêm tùy chọn. Sân khấu nối ý trước/sau theo hai vế chủ đề. Không chấm điểm, không biến cố hay vốn bắt buộc. HỌC không bị giới hạn ở kinh doanh.

Dùng phòng chính mới, một thiết bị mỗi nhóm, 3 lượt AI cho cả nhóm. Demo bằng ví dụ tĩnh hoặc phòng thử riêng. Bản nháp theo mã phòng/nhóm, khóa `aion_journey_v1_`; kịch bản máy chủ `journey-v1`, tách phiên bản cũ. Không có migration mới.

Phát hành: `index.html`, `app.css`, `workshop-content.js`, `workshop-ui.js`, `loi-dan.html`, `AI-On-Bat-Nghi-Hoc.pdf` và deploy Edge Function. Kiểm tra: `node --test tests/workshop.test.cjs`.

## Tổng kết AI tự động

Khi nhóm bấm Lưu, Edge Function lưu bài trước, đưa việc tổng kết vào hàng đợi rồi tạo nhận xét nền. Không cần mở Sân khấu để kích hoạt. Mỗi nhóm có ba ô BẬT, NGHĨ, HỌC theo tiêu chí hiện hành, trạng thái, căn cứ trích nguyên văn và câu hỏi dẫn tiếp; chặng chưa nộp luôn Chưa đủ dữ liệu. Không chấm điểm hay xếp hạng.

Sân khấu đọc bảng đã lưu mỗi 3,5 giây. Cùng bài và tiêu chí không gọi lại AI; bài sửa sinh bản nhận xét mới, phản hồi AI cũ không ghi đè bản mới. Lỗi tạm thời thử lại tối đa 3 lần; hiển thị rõ nếu chưa tạo được nhận xét. Nút Tải nhận xét xuất .txt. Xóa bài test trong phòng cũng xóa tổng kết tương ứng.

Cần chạy migration `007_team_summaries.sql` và deploy cả `index.ts`, `summary.ts`. Frontend cần thêm `assessment-ui.js`. Dùng API key/model OpenAI đã cấu hình; tổng kết có phát sinh lượt API riêng với lượt hỏi của sinh viên. Thử nghiệm: `node --test tests/workshop.test.cjs tests/summary.test.cjs`.

## Bước 1 – Tạo project trên Supabase

1. Đăng ký / đăng nhập tại [supabase.com](https://supabase.com/).
2. Nhấn **New Project**, chọn khu vực gần Việt Nam (ví dụ Singapore).
3. Đợi project khởi tạo xong.
4. Vào **SQL Editor** (menu trái), chạy **lần lượt**:
   - Dán nội dung `supabase/migrations/001_init.sql` → nhấn **Run**.
   - Chạy tiếp các migration từ `002` đến `006` theo thứ tự tên file.
5. Ghi lại từ **Settings → API**:
   - **Project URL** (ví dụ: `https://abc123.supabase.co`)
   - **anon / public key** (chuỗi dài bắt đầu bằng `eyJ…`)

> **Nâng cấp từ phiên bản trước?** Nếu đã chạy `001_init.sql`, chỉ cần chạy thêm `002_activities_evaluation.sql`. Dữ liệu cũ được giữ nguyên.

## Bước 2 – Triển khai Edge Function

Cần [Supabase CLI](https://supabase.com/docs/guides/cli/getting-started):

```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
```

Đặt secrets (thay giá trị thật):

```bash
supabase secrets set OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
supabase secrets set OPENAI_MODEL=gpt-4o-mini
supabase secrets set FACILITATOR_PIN=MaCuaBan123
```

- `OPENAI_API_KEY`: lấy từ [platform.openai.com/api-keys](https://platform.openai.com/api-keys). **Tạo API key riêng, không dùng key chính.**
- `OPENAI_MODEL`: model muốn dùng (ví dụ `gpt-4o-mini`, `gpt-4o`). Thay đổi bất cứ lúc nào bằng `supabase secrets set`.
- `FACILITATOR_PIN`: mã do bạn tự chọn, dùng để tạo và đóng phòng.

Deploy function:

```bash
supabase functions deploy ai-on
```

> **Chi phí API**: OpenAI tính phí riêng theo số token, **không nằm trong gói ChatGPT Plus/Pro**. Với ~30 sinh viên × 3 lượt dùng `gpt-4o-mini`, chi phí thường **dưới $1**. Nên đặt giới hạn chi tiêu (**Settings → Organization → Limits**) trong dashboard OpenAI trước buổi học để tránh phát sinh ngoài ý muốn.

## Bước 3 – Cấu hình giao diện

Mở `index.html`, tìm hai dòng ở đầu `<script>` và thay bằng giá trị thật:

```js
const FUNCTION_URL = "https://YOUR_PROJECT_REF.supabase.co/functions/v1/ai-on";
const PUBLIC_ANON_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";
```

> **Không đặt** `OPENAI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` hoặc mã PIN vào file này.

## Bước 4 – Deploy giao diện lên GitHub Pages

1. Tạo repository trên GitHub.
2. Push code:

```bash
git init
git add .
git commit -m "AI ON workshop app"
git branch -M main
git remote add origin https://github.com/USERNAME/ai-on-workshop.git
git push -u origin main
```

3. Vào **Settings → Pages**, chọn nhánh `main`, thư mục `/ (root)`.
4. Đợi 1–2 phút, mở link GitHub Pages, kiểm tra cả ba tab.

> Nếu `index.html` nằm trong thư mục con, chọn thư mục tương ứng hoặc chuyển file ra gốc repo.

Tạo QR code dẫn tới link GitHub Pages để sinh viên quét.

---

## Bài thu hoạch cuối chương trình

Mã QR "Bài thu hoạch" trong Quản lý phòng mở `danh-gia.html?room=MÃ`. Sinh viên điền họ tên, ngành học, mức hiểu BẬT/NGHĨ/HỌC (Chưa rõ, Hiểu một phần, Hiểu rõ, Giải thích được cho người khác), cách nghĩ và cách học mang về, câu hỏi thêm (không bắt buộc).

Báo cáo: nút "Báo cáo bài thu hoạch" trong Quản lý phòng, hoặc `danh-gia.html?report=1&room=MÃ`. Cần mã điều phối. Có thanh tỷ lệ theo mức hiểu, bảng bài nộp và nút tải CSV.

Triển khai: chạy `supabase/migrations/009_workshop_surveys.sql` trong SQL Editor của Supabase, rồi deploy Edge Function `ai-on` như các lần trước. Trước khi deploy, mã bài thu hoạch và báo cáo chưa hoạt động.

Câu kiểm tra nhanh (Quán cà phê gần trường ít khách, nên làm gì trước khi giảm giá?) có đáp án đúng là "Hỏi người mua". Báo cáo hiển thị số lượt chọn từng đáp án và cột riêng trong bảng và CSV. Triển khai thêm `supabase/migrations/010_survey_check_question.sql` trước khi deploy Edge Function. Bài đã nộp trước đó để trống câu này.

Phiếu ra về đã gộp vào bài thu hoạch: tab Phiếu ra về nhúng `danh-gia.html?embed=1`. Bài nộp có thêm mục tham gia buổi sau (Có, Có thể, Không cần thiết) và chủ đề muốn trao đổi. Báo cáo đếm hai mục này để quyết định có mở chủ đề mới không. Cần chạy thêm `supabase/migrations/011_survey_next_steps.sql`. Phiếu cá nhân cũ lưu trên thiết bị đã bị bỏ.
