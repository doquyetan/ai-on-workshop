import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { queueTeamSummary } from "./summary.ts";
declare const EdgeRuntime: { waitUntil(task: Promise<unknown>): void };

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
  "Bạn cùng sinh viên năm nhất bật tư duy kinh doanh. Tình huống: quán gần trường giảm giá nhưng ít người mua, chưa có dữ kiện xác định nguyên nhân. Đọc ý ban đầu của nhóm. Đưa đúng 3 khả năng khác nhau và mỗi khả năng một câu hỏi ngắn hỏi người mua về trải nghiệm thật. Luôn gọi đó là giả thuyết, không kết luận nguyên nhân. Không mặc định ý nhóm sai, không đưa đáp án bí mật. Kết bằng mời nhóm tự chọn một câu hỏi và lý do. Tiếng Việt đơn giản, tối đa 180 từ, không thuật ngữ, không tính toán.";

const LEARN_INSTRUCTIONS =
  "Bạn hỗ trợ sinh viên năm nhất làm chủ cách học. Đọc nội dung môn học nhóm thực sự chọn và chỗ nhóm chưa hiểu; không ép về kinh doanh nếu nhóm chọn nội dung khác. Theo yêu cầu, giải thích bằng lời đơn giản và ví dụ minh họa hoặc đặt một câu vận dụng dễ chưa kèm đáp án. Tối đa 3 ý ngắn, 180 từ. Mời nhóm đóng gợi ý, tự nói lại và tạo một ví dụ khác, hoặc ghi điều còn chưa hiểu. Gợi ý đối chiếu tài liệu môn học. Không chấm điểm, không bịa nguồn, không coi nhắc lại nguyên văn là hiểu.";

const MARKET_INSTRUCTIONS =
  "Bạn là chuyên gia marketing cho sinh viên Việt Nam khởi nghiệp với ngân sách nhỏ. Trả lời bằng tiếng Việt, cụ thể, không bịa số liệu thị trường. Đề xuất: (1) Insight khách hàng, (2) 3 ý tưởng nội dung (định dạng, thông điệp chính, tagline ngắn), (3) 2 kênh phân phối và chi phí ước tính, (4) 1 chỉ số đo lường (KPI) và mục tiêu trong 2 tuần, (5) Brief ngắn để nhóm tạo bài đăng bằng Figma Weave. Nêu rõ điều nào là giả định cần kiểm chứng. Không yêu cầu thông tin cá nhân.";

const VALIDATE_INSTRUCTIONS =
  "Bạn cùng sinh viên năm nhất tự chọn cách làm. Dựa vào bối cảnh, ý trước AI và ghi chép nghe người mua nếu có, gợi ý đúng 3 việc nhỏ để tìm hiểu vấn đề quán gần trường. Mỗi việc một câu và một lý do. Chưa đề nghị mua bán, chi tiền, quảng cáo hoặc kế hoạch phức tạp khi chưa hiểu vấn đề. Không quyết định thay, không ép nhóm đổi ý. Kết bằng hỏi nhóm chọn gì, vì sao và có thể giữ lựa chọn ban đầu. Không bịa dữ kiện. Tiếng Việt dễ hiểu, tối đa 180 từ.";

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
      const { error } = await db.from("sessions").insert({ code, status: "open", timed_mode: false });
      if (error) throw error;
      return json({ code });
    }

    if (body.action === "load-script") {
      const { data } = await db
        .from("scripts")
        .select("blocks,updated_at")
        .eq("id", body.version === "journey-v1" ? "journey-v1" : body.version === "beginner-v1" ? "beginner-v1" : body.version === "discussion-v1" ? "discussion-v1" : "default")
        .maybeSingle();
      return json({ blocks: data?.blocks ?? null, updated_at: data?.updated_at ?? null, version: body.version === "journey-v1" ? "journey-v1" : body.version === "beginner-v1" ? "beginner-v1" : body.version === "discussion-v1" ? "discussion-v1" : "legacy" });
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
        .upsert({ id: body.version === "journey-v1" ? "journey-v1" : body.version === "beginner-v1" ? "beginner-v1" : body.version === "discussion-v1" ? "discussion-v1" : "default", blocks, updated_at: new Date().toISOString() });
      if (error) throw error;
      return json({ ok: true });
    }

    const code = clean(body.code, 8).toUpperCase();
    if (!/^[A-Z0-9]{6,8}$/.test(code))
      return json({ error: "Mã phòng cần 6–8 ký tự." }, 400);
    const { data: session, error: sErr } = await db
      .from("sessions")
      .select("id,status,timed_mode,active_activity")
      .eq("code", code)
      .maybeSingle();
    if (sErr) throw sErr;
    if (!session) return json({ error: "Phòng không tồn tại." }, 404);

    // A save queues feedback on the server, even when the facilitator's screen is closed.
    // Reads also backfill older saved work and retry transient errors, bounded by the queue.
    async function syncTeamSummaries(team?: number) {
      const [work, cache] = await Promise.all([
        db.from("submissions").select("id,team_no,activity_type,problem,chosen_solution,evaluation,created_at").eq("session_id",session.id).order("created_at"),
        db.from("team_summaries").select("*").eq("session_id",session.id),
      ]);
      if(work.error)throw work.error;if(cache.error)throw cache.error;
      const teams=team?[team]:[...new Set((work.data||[]).filter(x=>x.chosen_solution?.trim()).map(x=>x.team_no))];
      await Promise.all(teams.map(t=>queueTeamSummary(db,session.id,t,work.data||[],(cache.data||[]).find(x=>x.team_no===t),task=>EdgeRuntime.waitUntil(task),(Deno.env.get("OPENAI_API_KEY")||"").trim(),Deno.env.get("OPENAI_MODEL"))));
      const {data,error}=await db.from("team_summaries").select("team_no,rubric_version,source_count,status,summary,error,attempts,updated_at").eq("session_id",session.id).order("team_no");
      if(error)throw error;return data||[];
    }
    if(body.action==="list-team-summaries"){
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      return json({items:await syncTeamSummaries(),rubric_version:"journey-v1"});
    }

    if(body.action==="get-workshop-state"){
      const [rounds,receipts]=await Promise.all([
        db.from("workshop_rounds").select("activity,started_at,ends_at,status").eq("session_id",session.id),
        db.from("round_receipts").select("team_no,activity,partial,submitted_at").eq("session_id",session.id)
      ]);
      if(rounds.error)throw rounds.error;if(receipts.error)throw receipts.error;
      return json({timed_mode:session.timed_mode,active_activity:session.active_activity,status:session.status,server_now:new Date().toISOString(),rounds:rounds.data,receipts:receipts.data});
    }
    if(body.action==="control-round"){
      if(!Deno.env.get("FACILITATOR_PIN")||clean(body.pin,100)!==Deno.env.get("FACILITATOR_PIN"))return json({error:"Mã điều phối không đúng."},401);
      const {data,error}=await db.rpc("control_workshop_round",{p_session:session.id,p_activity:clean(body.activity,20),p_action:clean(body.operation,20),p_minutes:Number(body.minutes)||15});
      if(error)return json({error:error.message},400);return json({round:data});
    }
    if(body.action==="submit-round"){
      const {data,error}=await db.rpc("submit_workshop_round",{p_session:session.id,p_team:Number(body.team),p_activity:clean(body.activity,20),p_submission:clean(body.submission_id,100)||null,p_problem:clean(body.problem,700),p_context:clean(body.user_description,500),p_prompt:clean(body.prompt,1800),p_before:clean(body.before,300),p_after:clean(body.after,500),p_question:clean(body.question,300),p_partial:body.partial===true});
      if(error)return json({error:error.message},400);
      try{await syncTeamSummaries(Number(body.team));}catch{}
      return json(data);
    }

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
      const { error: e3 } = await db.from("team_summaries").delete().eq("session_id", session.id);
      if (e3) throw e3;
      const {error:e4}=await db.from("workshop_rounds").delete().eq("session_id",session.id);if(e4)throw e4;
      const {error:e5}=await db.from("workshop_surveys").delete().eq("session_id",session.id);if(e5)throw e5;
      await db.from("sessions").update({active_activity:null}).eq("id",session.id);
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
      for (let t = 1; t <= 10; t++)
        teams[t] = items.filter((s: any) => s.team_no === t).length;
      return json({ items, teams, session_status: session.status });
    }

    // --- Survey report (facilitator PIN required; personal data stays server-side) ---
    if (body.action === "list-surveys") {
      const pin = clean(body.pin, 100);
      const expected = Deno.env.get("FACILITATOR_PIN");
      if (!expected || pin !== expected)
        return json({ error: "Mã điều phối không đúng." }, 401);
      const { data, error } = await db
        .from("workshop_surveys")
        .select("id,student_name,major,levels,check_answer,mindset,learning,question,next_topic,want_next,created_at")
        .eq("session_id", session.id)
        .order("created_at", { ascending: true })
        .limit(500);
      if (error) throw error;
      return json({ items: data ?? [] });
    }

    // --- Write actions require open session ---
    if (session.status !== "open")
      return json({ error: "Phòng đã đóng, không nhận bài mới." }, 403);

    // --- Submit closing survey (requires open session) ---
    if (body.action === "submit-survey") {
      const LEVELS = ["chua_ro", "mot_phan", "ro", "giai_thich"];
      const KEYS = ["bat", "nghi", "hoc"];
      const name = clean(body.student_name, 60);
      const major = clean(body.major, 80);
      const mindset = clean(body.mindset, 700);
      const learning = clean(body.learning, 700);
      const question = clean(body.question, 700);
      if (name.length < 2) return json({ error: "Nhập họ và tên." }, 400);
      if (major.length < 2) return json({ error: "Nhập ngành học." }, 400);
      if (!mindset || !learning) return json({ error: "Hãy trả lời hai câu cuối." }, 400);
      const checkAnswer = clean(body.check_answer, 20);
      if (!["giam_gia", "hoi_nguoi_mua", "quang_cao"].includes(checkAnswer))
        return json({ error: "Chọn đáp án cho câu kiểm tra." }, 400);
      const nextTopic = clean(body.next_topic, 20);
      if (!["kiem_chung", "marketing_ai", "hoc_nhom_ai", "khac"].includes(nextTopic))
        return json({ error: "Chọn chủ đề muốn trao đổi tiếp." }, 400);
      const wantNext = clean(body.want_next, 20);
      if (!["co", "co_the", "khong"].includes(wantNext))
        return json({ error: "Cho biết bạn có muốn tham gia buổi sau không." }, 400);
      const raw = body.levels && typeof body.levels === "object" ? body.levels : {};
      const levels: Record<string, string> = {};
      for (const k of KEYS) {
        const v = clean(raw[k], 20);
        if (!LEVELS.includes(v)) return json({ error: "Chọn mức hiểu cho cả ba chặng." }, 400);
        levels[k] = v;
      }
      const { error } = await db.from("workshop_surveys").insert({
        session_id: session.id,
        student_name: name,
        major,
        levels,
        check_answer: checkAnswer,
        next_topic: nextTopic,
        want_next: wantNext,
        mindset,
        learning,
        question,
      });
      if (error) throw error;
      return json({ ok: true });
    }

    // --- Save evaluation ---
    if (body.action === "save-evaluation") {
      if(session.timed_mode)return json({error:"Dùng nút Nộp bài trong Sân chơi."},400);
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
        .select("id,team_no")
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
      try{await syncTeamSummaries(sub.team_no);return json({ ok: true, summary_status: "queued" });}
      catch{console.error("Could not enqueue team feedback");return json({ok:true,summary_status:"unavailable"});}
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
      if(session.timed_mode){
        const {data:round,error}=await db.from("workshop_rounds").select("ends_at,status").eq("session_id",session.id).eq("activity",activityType).maybeSingle();
        if(error)throw error;
        if(session.active_activity!==activityType||!round||round.status!=="open"||Date.parse(round.ends_at)<=Date.now())return json({error:"Bài chưa mở hoặc đã hết giờ. Chờ người điều phối."},403);
        const {data:receipt}=await db.from("round_receipts").select("partial").eq("session_id",session.id).eq("team_no",team).eq("activity",activityType).maybeSingle();
        if(receipt)return json({error:"Nhóm đã nộp bài này."},403);
      }
      const problem = clean(body.problem, 700);
      const userDescription = clean(body.user_description, 500);
      const prompt = clean(body.prompt, 1800);

      if (!Number.isInteger(team) || team < 1 || team > 10)
        return json({ error: "Chọn nhóm từ 1 đến 10." }, 400);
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
