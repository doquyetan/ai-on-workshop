# AI On. Bật tư duy kinh doanh, làm chủ cách học

Webapp điều phối buổi trao đổi 150 phút, dự kiến 30 sinh viên quản trị kinh doanh chia 5 nhóm. Marketing để buổi sau.

## Trải nghiệm mới

- **Sân chơi:** 9 chặng, chọn phe có dữ kiện bổ sung, phỏng vấn chéo, biến cố, 5 tiêu chí phản hồi.
- **Bàn nhóm:** một bài toán xuyên suốt, ngân sách thử nghiệm giả lập 1 triệu đồng / 7 ngày, ba lượt AI: cùng nghĩ → phản biện và bẻ lái → học rồi tự giải thích.
- Ghi lựa chọn trước AI; giữ quyết định trước trong ngữ cảnh gửi lượt sau; yêu cầu lưu đủ phản tư trước khi chuyển chặng.
- **Sân khấu:** mỗi nhóm một thẻ quyết định mới nhất, xem lại được lịch sử các lượt và câu hỏi/gợi ý AI.
- **Phiếu ra về:** cá nhân ghi và tải phiếu; chỉ lưu trên thiết bị, không tự gửi lên phòng. Bình chọn chủ đề tiếp theo bằng giơ tay.
- **Điều phối & lời dẫn:** lịch từng chặng, cách xử lý sự cố và lời nói mẫu từ mở đầu đến kết thúc. [Mở bản đọc/in](loi-dan.html).
- Tạo/đóng phòng, QR, bộ đếm giờ, tải tổng hợp vẫn dùng API hiện có. Điểm prompt không còn trong luồng chương trình.

Bản nháp lưu theo mã phòng và nhóm trên **một thiết bị**; không đồng bộ bản nháp giữa thiết bị. Phiếu cá nhân chỉ có một bản trên mỗi thiết bị. Nội dung quyết định chỉ lên phòng sau khi bấm **Lưu đánh giá**. Không nhập dữ liệu cá nhân.

## Chạy và kiểm tra

```powershell
python -m http.server 8766 --bind 127.0.0.1
node --test tests/workshop.test.cjs
```

Mở `http://127.0.0.1:8766/`. Muốn sinh viên truy cập, cần triển khai lên địa chỉ HTTPS dùng chung. Khi phát hành, đưa cả `index.html`, `app.css`, `workshop-content.js`, `workshop-ui.js`, `loi-dan.html` lên hosting, đồng thời deploy lại Edge Function. Không chỉ chép riêng file HTML.

Kịch bản máy chủ dùng khóa `discussion-v1`, tách với bản `default` cũ. Giao diện từ chối dùng kịch bản không có phiên bản đúng, nên vẫn hiển thị kịch bản mới nếu máy chủ chưa cập nhật. Chỉnh/lưu kịch bản mới lên máy chủ cần Edge Function mới và bảng `scripts` từ migration `005`. Bản nâng cấp không cần migration mới nếu đã chạy đủ `001`–`006`.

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

## Mạch chương trình 150 phút

| Phút | Hoạt động |
|---|---|
| 0–12 | Bắt sóng từ trải nghiệm AI của sinh viên |
| 12–25 | Chọn phe, bổ sung dữ kiện, chọn lại |
| 25–40 | Hiểu vấn đề, phân vai, ghi lựa chọn trước AI |
| 40–60 | Lượt 1: AI cùng nghĩ |
| 60–75 | Phỏng vấn chéo theo vòng |
| 75–85 | Nghỉ và đổi vai |
| 85–105 | Lượt 2: phản biện và bẻ lái |
| 105–120 | Lượt 3: học và tự giải thích |
| 120–140 | Sàn quyết định, mỗi nhóm 2 phút + 1 phút phản biện |
| 140–150 | Phiếu ra về, chọn chủ đề tiếp, kết thúc |

Mất mạng/API lỗi: dùng giấy, tự tạo phương án rồi tiếp tục phản biện; không trình bày phương án tự nghĩ như kết quả AI.

## Cấu trúc và giới hạn

- `index.html`: màn hình và API.
- `app.css`: thiết kế giao diện, bố cục responsive và chế độ trình chiếu.
- `workshop-content.js`: tình huống, tiêu chí, kịch bản và lời dẫn dùng chung.
- `workshop-ui.js`: luồng ba lượt, bản nháp, phiếu ra về.
- `loi-dan.html`: bản đọc đầy đủ, có mục lục và nút In / Lưu PDF.
- `supabase/functions/ai-on/index.ts`: API và chỉ dẫn AI; giữ endpoint cũ để tương thích.
- `tests/workshop.test.cjs`: kiểm tra luồng với API giả lập, không tốn lượt thật.

5 nhóm / phòng; 3 lượt AI / nhóm; tối đa 25 lượt / phòng. Bài toán 700 ký tự, bối cảnh 500; câu hỏi tự viết 600, tổng câu hỏi kèm ghi chép tối đa 1.800; mỗi ô phản tư 300; quyết định 500. AI trả tối đa 700 token. Không có đăng nhập hay khóa nhóm riêng; đây là bản cho buổi trao đổi nhỏ.
