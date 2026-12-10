// Records a course completion for a signed-in learner.
import { admin, json, userFrom } from "./_shared.mjs";
const s = (v, n) => String(v == null ? "" : v).slice(0, n);
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  const b = await req.json().catch(() => ({}));
  if (!b.certificate_id || !b.full_name || !b.course_id) return json({ error: "Missing details." }, 400);
  const { error } = await admin().from("course_completions").upsert({
    user_id: user.id, course_id: s(b.course_id, 60), version: s(b.version, 20), certificate_id: s(b.certificate_id, 40),
    full_name: s(b.full_name, 120), email: s(b.email || user.email, 200), employer: s(b.employer, 200),
    hazmat_function: s(b.hazmat_function, 200), track: s(b.track, 120),
    score: Number.isFinite(+b.score) ? +b.score : null, total: Number.isFinite(+b.total) ? +b.total : null,
  }, { onConflict: "certificate_id" });
  if (error) return json({ error: error.message }, 500);
  return json({ ok: true });
};
export const config = { path: "/api/complete" };
