// Owner-only question review: mark each CHP question's wording, answer and reference as checked.
import { admin, json, userFrom, isAdminEmail } from "./_shared.mjs";

async function all(db, table, cols) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from(table).select(cols).range(from, from + 999);
    if (error) throw error;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

export default async (req) => {
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  if (!isAdminEmail(user.email)) return json({ error: "This account is not an administrator." }, 403);
  const db = admin();
  try {
    if (req.method === "GET") {
      const id = new URL(req.url).searchParams.get("id");
      if (id) {
        const { data: q, error } = await db.from("questions").select("*").eq("id", id).maybeSingle();
        if (error) throw error;
        if (!q) return json({ error: "No such question." }, 404);
        const { data: v } = await db.from("question_vetting").select("*").eq("question_id", id).maybeSingle();
        return json({ q, v: v || null });
      }
      const [qs, vs] = await Promise.all([all(db, "questions", "id,exam,seq,code,topic,diff"), all(db, "question_vetting", "question_id,q_ok,a_ok,ref_ok,note,updated_at")]);
      const vm = new Map(vs.map((v) => [v.question_id, v]));
      qs.sort((a, b) => a.exam - b.exam || a.seq - b.seq);
      return json({ items: qs.map((q) => ({ ...q, ...(vm.get(q.id) || { q_ok: false, a_ok: false, ref_ok: false, note: null, updated_at: null }) })) });
    }
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (!b.id) return json({ error: "Missing question id." }, 400);
      const row = { question_id: String(b.id), q_ok: !!b.q_ok, a_ok: !!b.a_ok, ref_ok: !!b.ref_ok, note: b.note ? String(b.note).slice(0, 4000) : null, updated_at: new Date().toISOString(), updated_by: user.email };
      const { error } = await db.from("question_vetting").upsert(row, { onConflict: "question_id" });
      if (error) throw error;
      return json({ ok: true, v: row });
    }
    return json({ error: "GET or POST only" }, 405);
  } catch (e) {
    const m = String(e.message || e);
    return json({ error: /question_vetting/.test(m) && /does not exist|relation/.test(m) ? "The review table isn't set up yet. Run supabase/chp-bank-update.sql in Supabase first." : m }, 500);
  }
};
export const config = { path: "/api/vet" };
