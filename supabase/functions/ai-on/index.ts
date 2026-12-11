import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const SOLVE_INSTRUCTIONS =
  "Bạn là bạn đồng hành tư duy của sinh viên quản trị kinh doanh. Trả lời tiếng Việt, ngắn gọn. Giữ bài toán của nhóm, ngân sách thử nghiệm giả lập tối đa 1 triệu đồng, 7 ngày. Đưa tối đa 3 cách thử, so sánh giá trị khách hàng, chi phí, thời gian và một đánh đổi. Phân biệt dữ kiện nhóm cung cấp, giả định và số liệu minh họa. Không bịa số liệu thị trường, không quyết định thay nhóm. Kết bằng một câu hỏi phản biện để nhóm tự chọn. Không yêu cầu thông tin cá nhân.";

const LEARN_INSTRUCTIONS =
  "Bạn đồng hành học tập chủ động với sinh viên quản trị kinh doanh. Tìm khái niệm muốn học trong yêu cầu, dùng bài toán gốc làm bối cảnh. Trả lời tiếng Việt: giải thích ngắn, một ví dụ cụ thể có số liệu ghi rõ giả lập nếu cần, rồi 2 câu hỏi vận dụng CHƯA kèm đáp án. Mời nhóm đóng câu trả lời, tự giải thích lại và đối chiếu giáo trình/tài liệu môn học. Không bịa nguồn, không yêu cầu thông tin cá nhân.";

const MARKET_INSTRUCTIONS =
  "Bạn là chuyên gia marketing cho sinh viên Việt Nam khởi nghiệp với ngân sách nhỏ. Trả lời bằng tiếng Việt, cụ thể, không bịa số liệu thị trường. Đề xuất: (1) Insight khách hàng, (2) 3 ý tưởng nội dung (định dạng, thông điệp chính, tagline ngắn), (3) 2 kênh phân phối và chi phí ước tính, (4) 1 chỉ số đo lường (KPI) và mục tiêu trong 2 tuần, (5) Brief ngắn để nhóm tạo bài đăng bằng Figma Weave. Nêu rõ điều nào là giả định cần kiểm chứng. Không yêu cầu thông tin cá nhân.";

const VALIDATE_INSTRUCTIONS =
  "Bạn phản biện cùng sinh viên quản trị kinh doanh. Dựa vào quyết định trước, ghi chép phỏng vấn và biến cố nhóm cung cấp, đề xuất 2 cách điều chỉnh và một đánh đổi giữa giá trị khách hàng, chi phí, thời gian hoặc chất lượng. Nêu giả định yếu nhất; đề xuất một thử nghiệm trong 7 ngày, trong ngân sách giả lập còn lại, có người phụ trách, chỉ số và ngưỡng tiếp tục/đổi hướng để nhóm cân nhắc. Nêu rõ số liệu đề xuất là giả định. Vài cuộc phỏng vấn bạn học chưa đại diện toàn thị trường. Không bịa thông tin, không quyết định thay nhóm, không yêu cầu thông tin cá nhân. Trả lời tiếng Việt ngắn gọn.";

const SCORE_INSTRUCTIONS = `Bạn là giám khảo chấm điểm chất lượng prompt (yêu cầu gửi cho AI). Chấm prompt theo 5 tiêu chí, mỗi tiêu chí 1-10 điểm. Trả lời bằng tiếng Việt.

Tiêu chí:
1. boi_canh (Bối cảnh): Prompt có nêu tình huống, vai trò, hoàn cảnh không?
2. doi_tuong (Đối tượng): Có xác định ai liên quan, nhu cầu của họ không?
3. nhiem_vu (Nhiệm vụ): Yêu cầu AI làm gì có rõ ràng, cụ thể không?
4. gioi_han (Giới hạn): Có đặt phạm vi, số lượng, thời gian, điều kiện không?
5. dinh_dang (Định dạng): Có yêu cầu trình bày kết quả theo dạng cụ thể không?

Chấm nghiêm túc, công bằng. Prompt ngắn, chung chung thì điểm thấp. Prompt chi tiết, đầy đủ 5 thành phần thì điểm cao.

Trả về đúng JSON (không thêm text ngoài JSON):
{"boi_canh":{"score":0,"comment":""},"doi_tuong":{"score":0,"comment":""},"nhiem_vu":{"score":0,"comment":""},"gioi_han":{"score":0,"comment":""},"dinh_dang":{"score":0,"comment":""},"total":0,"feedback":"nhận xét tổng quát 2-3 câu và gợi ý cải thiện"}
`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Chỉ hỗ trợ POST." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey)
    return json({ error: "Máy chủ chưa cấu hình Supabase." }, 500);
  const db = createClient(url, serviceKey, { auth: { persistSession: false } });

  try {
    const body = await req.json();

    if (body.action === "create-session") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      const code = crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase();
      const { error } = await db.from("sessions").insert({ code, status: "open" });
      if (error) throw error;
      return json({ code });
    }

    if (body.action === "load-script") {
      const { data } = await db
        .from("scripts")
        .select("blocks,updated_at")
        .eq("id", body.version === "discussion-v1" ? "discussion-v1" : "default")
        .maybeSingle();
      return json({ blocks: data?.blocks ?? null, updated_at: data?.updated_at ?? null, version: body.version === "discussion-v1" ? "discussion-v1" : "legacy" });
    }

    if (body.action === "save-script") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      const blocks = body.blocks;
      if (!Array.isArray(blocks) || blocks.length > 20)
        return json({ error: "Dữ liệu không hợp lệ." }, 400);
      const { error } = await db
        .from("scripts")
        .upsert({ id: body.version === "discussion-v1" ? "discussion-v1" : "default", blocks, updated_at: new Date().toISOString() });
      if (error) throw error;
      return json({ ok: true });
    }

    const code = clean(body.code, 8).toUpperCase();
    if (!/^[A-Z0-9]{6,8}$/.test(code))
      return json({ error: "Mã phòng cần 6–8 ký tự." }, 400);
    const { data: session, error: sErr } = await db
      .from("sessions")
      .select("id,status")
      .eq("code", code)
      .maybeSingle();
    if (sErr) throw sErr;
    if (!session) return json({ error: "Phòng không tồn tại." }, 404);

    // --- Close session (PIN required, any status) ---
    if (body.action === "close-session") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      await db.from("sessions").update({ status: "closed" }).eq("id", session.id);
      return json({ ok: true });
    }

    // --- Reopen session (PIN required) ---
    if (body.action === "reopen-session") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      await db.from("sessions").update({ status: "open" }).eq("id", session.id);
      return json({ ok: true });
    }

    // --- Clear all submissions and prompt scores in room (PIN required) ---
    if (body.action === "clear-entries") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      const { error: e1 } = await db.from("submissions").delete().eq("session_id", session.id);
      if (e1) throw e1;
      const { error: e2 } = await db.from("prompt_scores").delete().eq("session_id", session.id);
      if (e2) throw e2;
      return json({ ok: true });
    }

    // --- List prompt scores (any status) ---
    if (body.action === "list-scores") {
      const { data, error } = await db
        .from("prompt_scores")
        .select("id,student_name,major,prompt_text,scores,feedback,total_score,created_at")
        .eq("session_id", session.id)
        .order("total_score", { ascending: false })
        .limit(60);
      if (error) throw error;
      return json({ items: data ?? [], session_status: session.status });
    }

    // --- List submissions (any status – teacher can still view after closing) ---
    if (body.action === "list-submissions") {
      const { data, error } = await db
        .from("submissions")
        .select(
          "id,team_no,activity_type,problem,user_description,prompt,answer,chosen_solution,evaluation,created_at"
        )
        .eq("session_id", session.id)
        .order("created_at", { ascending: false })
        .limit(25);
      if (error) throw error;
      const items = data ?? [];
      const teams: Record<number, number> = {};
      for (let t = 1; t <= 5; t++)
        teams[t] = items.filter((s: any) => s.team_no === t).length;
      return json({ items, teams, session_status: session.status });
    }

    // --- Write actions require open session ---
    if (session.status !== "open")
      return json({ error: "Phòng đã đóng, không nhận bài mới." }, 403);

    // --- Save evaluation ---
    if (body.action === "save-evaluation") {
      const subId = clean(body.submission_id, 100);
      if (!subId) return json({ error: "Thiếu mã bài làm." }, 400);
      const chosenSolution = clean(body.chosen_solution, 500);
      const ev =
        typeof body.evaluation === "object" && body.evaluation
          ? {
              useful: clean(body.evaluation.useful, 300),
              assumptions: clean(body.evaluation.assumptions, 300),
              verify: clean(body.evaluation.verify, 300),
              next_steps: clean(body.evaluation.next_steps, 300),
            }
          : null;
      const { data: sub } = await db
        .from("submissions")
        .select("id")
        .eq("id", subId)
        .eq("session_id", session.id)
        .maybeSingle();
      if (!sub)
        return json({ error: "Bài làm không tìm thấy trong phòng này." }, 404);
      const { error } = await db
        .from("submissions")
        .update({ chosen_solution: chosenSolution, evaluation: ev })
        .eq("id", subId);
      if (error) throw error;
      return json({ ok: true });
    }

    // --- Score a prompt ---
    if (body.action === "score-prompt") {
      const studentName = clean(body.student_name, 50);
      const major = clean(body.major, 100);
      const promptText = clean(body.prompt_text, 2000);
      if (!studentName || studentName.length < 2)
        return json({ error: "Nhập họ và tên (ít nhất 2 ký tự)." }, 400);
      if (promptText.length < 12)
        return json({ error: "Prompt cần ít nhất 12 ký tự." }, 400);

      const { count: nameCount } = await db
        .from("prompt_scores")
        .select("id", { count: "exact", head: true })
        .eq("session_id", session.id)
        .eq("student_name", studentName);
      if ((nameCount ?? 0) >= 1)
        return json({ error: "Tên này đã nộp bài rồi. Chọn tên khác nếu muốn thử lại." }, 409);

      const { count: roomCount } = await db
        .from("prompt_scores")
        .select("id", { count: "exact", head: true })
        .eq("session_id", session.id);
      if ((roomCount ?? 0) >= 60)
        return json({ error: "Phòng đã đạt giới hạn 60 bài." }, 429);

      const apiKey = (Deno.env.get("OPENAI_API_KEY") ?? "").trim();
      if (!apiKey)
        return json({ error: "Máy chủ chưa cấu hình khóa AI." }, 500);

      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini",
          instructions: SCORE_INSTRUCTIONS,
          input: `Chấm điểm prompt sau và trả kết quả dạng json.\n\nPrompt cần chấm điểm:\n\n${promptText}`,
          max_output_tokens: 600,
          text: { format: { type: "json_object" } },
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        return json(
          { error: result.error?.message || "AI chưa phản hồi." },
          response.status === 429 ? 429 : 502
        );
      }

      const rawText = (result.output ?? [])
        .flatMap((x: any) => x.content ?? [])
        .filter((x: any) => x.type === "output_text")
        .map((x: any) => x.text)
        .join("");

      let parsed: any;
      try { parsed = JSON.parse(rawText); } catch {
        return json({ error: "AI trả về không đúng định dạng. Thử lại." }, 502);
      }

      const scores = {
        boi_canh: parsed.boi_canh ?? { score: 0, comment: "" },
        doi_tuong: parsed.doi_tuong ?? { score: 0, comment: "" },
        nhiem_vu: parsed.nhiem_vu ?? { score: 0, comment: "" },
        gioi_han: parsed.gioi_han ?? { score: 0, comment: "" },
        dinh_dang: parsed.dinh_dang ?? { score: 0, comment: "" },
      };
      const total =
        (scores.boi_canh.score || 0) +
        (scores.doi_tuong.score || 0) +
        (scores.nhiem_vu.score || 0) +
        (scores.gioi_han.score || 0) +
        (scores.dinh_dang.score || 0);
      const feedback = parsed.feedback || "";

      const { data: row, error: iErr } = await db
        .from("prompt_scores")
        .insert({
          session_id: session.id,
          student_name: studentName,
          major,
          prompt_text: promptText,
          scores,
          feedback,
          total_score: total,
        })
        .select("id")
        .single();
      if (iErr) throw iErr;

      return json({ ok: true, id: row.id, scores, total, feedback });
    }

    // --- Ask AI ---
    if (body.action === "ask-ai") {
      const team = Number(body.team);
      const activityType = clean(body.activity_type, 20) || "solve";
      const problem = clean(body.problem, 700);
      const userDescription = clean(body.user_description, 500);
      const prompt = clean(body.prompt, 1800);

      if (!Number.isInteger(team) || team < 1 || team > 5)
        return json({ error: "Chọn nhóm từ 1 đến 5." }, 400);
      if (!["solve", "learn", "market", "validate"].includes(activityType))
        return json({ error: "Loại hoạt động không hợp lệ." }, 400);
      if (problem.length < 8 || prompt.length < 12)
        return json(
          { error: "Mô tả vấn đề và yêu cầu dài hơn một chút nhé." },
          400
        );

      const { count: teamCount, error: cErr } = await db
        .from("submissions")
        .select("id", { count: "exact", head: true })
        .eq("session_id", session.id)
        .eq("team_no", team);
      if (cErr) throw cErr;
      if ((teamCount ?? 0) >= 3)
        return json(
          { error: "Nhóm đã dùng hết 3 lượt hỏi trong phòng này." },
          429
        );

      const { count: roomCount, error: rErr } = await db
        .from("submissions")
        .select("id", { count: "exact", head: true })
        .eq("session_id", session.id);
      if (rErr) throw rErr;
      if ((roomCount ?? 0) >= 25)
        return json({ error: "Phòng đã đạt giới hạn 25 lượt gửi." }, 429);

      const apiKey = (Deno.env.get("OPENAI_API_KEY") ?? "").trim();
      if (!apiKey)
        return json({ error: "Máy chủ chưa cấu hình khóa AI." }, 500);

      const instructions = (
        {
          solve: SOLVE_INSTRUCTIONS,
          learn: LEARN_INSTRUCTIONS,
          market: MARKET_INSTRUCTIONS,
          validate: VALIDATE_INSTRUCTIONS,
        } as Record<string, string>
      )[activityType];
      const input =
        activityType === "learn"
          ? `Bài toán gốc để vận dụng khái niệm: ${problem}\nBối cảnh nhóm: ${userDescription}\n\nYêu cầu và khái niệm muốn học: ${prompt}`
          : `Vấn đề: ${problem}\nĐối tượng / bối cảnh: ${userDescription}\n\nYêu cầu của nhóm: ${prompt}`;

      const { data: row, error: iErr } = await db
        .from("submissions")
        .insert({
          session_id: session.id,
          team_no: team,
          activity_type: activityType,
          problem,
          user_description: userDescription,
          prompt,
          answer: "Đang xử lý…",
        })
        .select("id")
        .single();
      if (iErr) throw iErr;

      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini",
          instructions,
          input,
          max_output_tokens: 700,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        await db
          .from("submissions")
          .update({ answer: "AI chưa trả lời được. Nhóm hãy thử lại sau." })
          .eq("id", row.id);
        return json(
          { error: result.error?.message || "Nhà cung cấp AI chưa phản hồi." },
          response.status === 429 ? 429 : 502
        );
      }

      const answer = (result.output ?? [])
        .flatMap((x: any) => x.content ?? [])
        .filter((x: any) => x.type === "output_text")
        .map((x: any) => x.text)
        .join("\n")
        .slice(0, 7000);
      const finalAnswer = answer || "AI không trả về nội dung.";
      await db
        .from("submissions")
        .update({ answer: finalAnswer })
        .eq("id", row.id);
      return json({ ok: true, submission_id: row.id, answer: finalAnswer });
    }

    return json({ error: "Thao tác không được hỗ trợ." }, 400);
  } catch (error) {
    console.error(error);
    return json(
      { error: "Có lỗi máy chủ. Hãy thử lại hoặc báo giảng viên." },
      500
    );
  }
});
