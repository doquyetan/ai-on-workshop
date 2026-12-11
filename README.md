# AI On. Bật tư duy kinh doanh, làm chủ cách học

Bản nhập môn dành cho sinh viên năm nhất lần đầu dùng AI. Dự kiến 150 phút, 30 sinh viên chia 5 nhóm. Một tình huống chung: câu lạc bộ tìm hiểu bữa sáng đặt trước cho người có tiết sớm.

## Cách tổ chức

Xem người điều phối làm mẫu bằng ví dụ tĩnh, làm cùng từng thao tác rồi mới tự thử. Nếu demo AI thật, dùng phòng thử riêng. Tạo phòng chính mới để đủ ba lượt mỗi nhóm.

1. Hỏi thử: câu hỏi đã điền sẵn, được giữ nguyên hoặc sửa một chi tiết.
2. Chọn điều phù hợp: kể điều vừa nghe (tùy chọn), chọn một việc nhỏ và một lý do.
3. Hiểu rồi nói lại: ba nút đổi cách giải thích trước khi gửi; chỉ gửi một lượt. Đọc xong tự kể lại hoặc ghi điều chưa hiểu.

Mỗi lượt lưu hai ô: nhóm chọn/hiểu được gì (bắt buộc, một câu ngắn) và muốn hỏi thêm gì (không bắt buộc). Không yêu cầu dự án riêng, vốn, biến cố, điểm hòa vốn, phản biện khó hay xếp hạng.

Sân chơi có 10 chặng; Sân khấu cho mỗi nhóm chia sẻ khoảng 1 phút. Ghi nhận sự tham gia. Phiếu ra về chỉ lưu trên thiết bị, không tự gửi lên phòng.

## Lưu và triển khai

Bản nháp mới dùng khóa riêng `aion_beginner_v1_` theo mã phòng và nhóm, không đồng bộ giữa thiết bị. Kịch bản máy chủ dùng `beginner-v1`, không bị kịch bản cũ ghi đè. Dùng cùng thiết bị suốt buổi. Chỉ bấm Lưu mới chia sẻ câu trả lời lên phòng.

Khi phát hành, đưa `index.html`, `app.css`, `workshop-content.js`, `workshop-ui.js`, `loi-dan.html`, `AI-On-Nhap-mon-Nam-1.pdf` lên hosting và deploy lại Edge Function. Không cần migration mới nếu đã chạy đủ 001-006.

```powershell
node --test tests/workshop.test.cjs
python -m http.server 8766 --bind 127.0.0.1
```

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

## Lịch 150 phút

0-10 bắt sóng; 10-25 làm mẫu; 25-35 vào nhóm; 35-55 lượt 1; 55-70 hỏi bạn bên cạnh; 70-80 nghỉ; 80-100 lượt 2; 100-120 lượt 3; 120-140 chia sẻ; 140-150 kết thúc.

Mất mạng: dùng ví dụ tĩnh được ghi rõ giả lập và viết giấy. Ba lượt AI cho mỗi nhóm, không phải mỗi sinh viên. Không nhập thông tin cá nhân.
