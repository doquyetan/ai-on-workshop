# AI ON! – Xưởng thực hành

Ứng dụng web cho buổi chuyên đề **"AI ON! – Bật tư duy kinh doanh, làm chủ cách học"**.
Khoảng 30 sinh viên chia 5 nhóm, cùng thực hành với AI đồng thời; giảng viên điều phối và chiếu kết quả chung.

## Tính năng

- **Luồng 5 bước** cho mỗi nhóm: chọn vấn đề → mô tả → viết prompt → xem gợi ý AI → đánh giá
- **Hai hoạt động**: "Tìm giải pháp cho vấn đề sinh viên" hoặc "Học một nội dung bằng AI"
- **Bảng kiểm đánh giá** sau khi AI trả lời (gợi ý hữu ích, giả định, kiểm chứng, bước tiếp)
- **Tạo phòng** bằng mã PIN – chỉ giảng viên biết
- **5 nhóm**, mỗi nhóm tối đa **3 lượt hỏi**, phòng tối đa **25 lượt**
- **Bộ đếm thời gian** cho giảng viên (bắt đầu, tạm dừng, đặt lại)
- **Đóng phòng** khi hết giờ; **tải bản tổng hợp** (.txt) không chứa thông tin cá nhân
- **Màn hình chung** tự làm mới, hiển thị nhóm nào đã gửi và số lượt còn lại
- Giao diện mobile-friendly, một file HTML duy nhất, tiếng Việt
- Khóa API, mã PIN chỉ ở phía máy chủ (Supabase Edge Function)

> Đây là bản mẫu cho buổi thực hành nhỏ. Không có đăng nhập, khóa phòng riêng hoặc cơ chế chống lạm dụng quy mô lớn. **Không nhập dữ liệu cá nhân.**

---

## Bước 1 – Tạo project trên Supabase

1. Đăng ký / đăng nhập tại [supabase.com](https://supabase.com/).
2. Nhấn **New Project**, chọn khu vực gần Việt Nam (ví dụ Singapore).
3. Đợi project khởi tạo xong.
4. Vào **SQL Editor** (menu trái), chạy **lần lượt**:
   - Dán nội dung `supabase/migrations/001_init.sql` → nhấn **Run**.
   - Dán nội dung `supabase/migrations/002_activities_evaluation.sql` → nhấn **Run**.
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

## Kịch bản buổi học (8:00 – 10:30)

| Thời gian | Hoạt động | Trên ứng dụng |
|-----------|-----------|---------------|
| 8:00–8:20 | Giới thiệu chuyên đề, chia nhóm | Giảng viên tạo phòng, chiếu mã |
| 8:20–8:35 | Giới thiệu prompt engineering, demo | Sinh viên mở app, nhập mã phòng |
| 8:35–9:15 | **Lượt 1**: Nhóm chọn vấn đề, viết prompt, gửi AI, đánh giá | Bước 1–5, đặt timer 15 phút |
| 9:15–9:30 | Giảng viên chiếu kết quả, thảo luận chung | Mở tab Màn hình chung |
| 9:30–9:40 | Nghỉ giải lao | |
| 9:40–10:05 | **Lượt 2**: Nhóm cải thiện prompt hoặc thử hoạt động "Học với AI" | Bước 1–5 lần 2, timer 15 phút |
| 10:05–10:20 | So sánh lượt 1 và 2, thảo luận bài học | Màn hình chung |
| 10:20–10:30 | Tổng kết, tải bản tổng hợp | Giảng viên nhấn "Tải bản tổng hợp", đóng phòng |

**Nếu có sự cố** (mất mạng, API hết quota): dùng mẫu prompt trên slide/phiếu giấy và tiếp tục thảo luận nhóm.

---

## Cấu trúc file

```
index.html                                    Giao diện (một file HTML)
supabase/
  config.toml                                  Cấu hình Edge Function
  migrations/
    001_init.sql                               Tạo bảng sessions & submissions
    002_activities_evaluation.sql              Thêm cột activity, evaluation
  functions/ai-on/index.ts                     Edge Function xử lý API
.env.example                                   Mẫu biến môi trường
```

## Giới hạn kỹ thuật

| Giới hạn | Giá trị |
|----------|---------|
| Số nhóm / phòng | 5 |
| Lượt gửi / nhóm / phòng | 3 |
| Tổng lượt gửi / phòng | 25 |
| Ký tự vấn đề | 700 |
| Ký tự mô tả đối tượng | 500 |
| Ký tự yêu cầu (prompt) | 1 800 |
| Ký tự mỗi câu đánh giá | 300 |
| Token đầu ra AI | 700 |
