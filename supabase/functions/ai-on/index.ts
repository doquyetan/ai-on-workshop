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
  "Bạn là người hướng dẫn sinh viên năm nhất tư duy giải quyết vấn đề. Trả lời bằng tiếng Việt, rõ ràng, thực tế. Không bịa thông tin. Phân biệt gợi ý với dữ kiện đã kiểm chứng. Đưa ra tối đa 3 phương án ngắn gọn; mỗi phương án gồm: tên ngắn, cách thử trong một tuần, và 1 câu hỏi để nhóm hỏi người dùng thật. Không yêu cầu thông tin cá nhân.";

const LEARN_INSTRUCTIONS =
  "Bạn là người hướng dẫn sinh viên năm nhất học tập chủ động. Trả lời bằng tiếng Việt, rõ ràng. Không bịa thông tin. Hãy: (1) Giải thích khái niệm bằng ví dụ gần gũi với sinh viên Việt Nam, (2) Đưa ra 3 câu hỏi luyện tập từ dễ đến khó để nhóm tự trả lời, (3) Gợi ý cách tự kiểm tra hiểu biết. Không yêu cầu thông tin cá nhân.";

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

    // --- Ask AI ---
    if (body.action === "ask-ai") {
      const team = Number(body.team);
      const activityType = clean(body.activity_type, 20) || "solve";
      const problem = clean(body.problem, 700);
      const userDescription = clean(body.user_description, 500);
      const prompt = clean(body.prompt, 1800);

      if (!Number.isInteger(team) || team < 1 || team > 5)
        return json({ error: "Chọn nhóm từ 1 đến 5." }, 400);
      if (!["solve", "learn"].includes(activityType))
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

      const instructions =
        activityType === "learn" ? LEARN_INSTRUCTIONS : SOLVE_INSTRUCTIONS;
      const input =
        activityType === "learn"
          ? `Nội dung muốn học: ${problem}\nKiến thức hiện có: ${userDescription}\n\nYêu cầu của nhóm: ${prompt}`
          : `Vấn đề: ${problem}\nĐối tượng gặp vấn đề: ${userDescription}\n\nYêu cầu của nhóm: ${prompt}`;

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
