// Group seats: GET lists the seat codes the signed-in user bought; POST { code } redeems one for the signed-in user.
import { admin, json, userFrom } from "./_shared.mjs";
import { COURSES } from "./_courses.mjs";
export default async (req) => {
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  const db = admin();
  if (req.method === "GET") {
    const course = new URL(req.url).searchParams.get("course");
    let q = db.from("course_seats").select("code,course_id,status,redeemed_email,redeemed_at,created_at").eq("buyer_id", user.id).order("created_at");
    if (course) q = q.eq("course_id", course);
    const { data, error } = await q;
    if (error) return json({ error: "Could not load your seats." }, 500);
    return json({ seats: data || [] });
  }
  if (req.method !== "POST") return json({ error: "GET or POST only" }, 405);
  const body = await req.json().catch(() => ({}));
  const code = String(body.code || "").trim().toUpperCase();
  if (!/^AEG-[0-9A-F]{8}$/.test(code)) return json({ error: "That does not look like a seat code. It looks like AEG-1A2B3C4D." }, 400);
  const { data: seat } = await db.from("course_seats").select("*").eq("code", code).maybeSingle();
  if (!seat) return json({ error: "Seat code not found." }, 404);
  if (seat.status === "refunded") return json({ error: "This seat is no longer valid. Please contact the person who gave it to you." }, 409);
  if (seat.redeemed_by && seat.redeemed_by !== user.id) return json({ error: "This seat code has already been used." }, 409);
  const c = COURSES[seat.course_id];
  if (!c) return json({ error: "Unknown course." }, 400);
  if (!seat.redeemed_by) {
    const { data: claimed, error: e1 } = await db.from("course_seats")
      .update({ redeemed_by: user.id, redeemed_email: user.email, redeemed_at: new Date().toISOString(), status: "redeemed" })
      .eq("code", code).is("redeemed_by", null).select("code");
    if (e1) return json({ error: "Could not redeem the seat. Please try again." }, 500);
    if (!claimed || !claimed.length) return json({ error: "This seat code has already been used." }, 409);
  }
  const { error: e2 } = await db.from("course_purchases").upsert({
    user_id: user.id, course_id: seat.course_id, stripe_session_id: "seat:" + code,
    stripe_payment_intent_id: seat.stripe_payment_intent_id, amount_paid: 0, status: "active",
    access_until: new Date(Date.now() + c.days * 86400000).toISOString(),
  }, { onConflict: "stripe_session_id" });
  if (e2) return json({ error: "Could not unlock the course. Please try again." }, 500);
  return json({ ok: true, course: seat.course_id, path: c.path });
};
export const config = { path: "/api/seats" };
