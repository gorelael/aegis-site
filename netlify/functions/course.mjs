// Delivers a paid course page to a signed-in buyer (or an administrator).
import { admin, json, userFrom, isAdminEmail } from "./_shared.mjs";
import { COURSES } from "./_courses.mjs";
import DOT_RAM from "./_course-dot-ram.mjs";
const PAGES = { "dot-ram": DOT_RAM };

export default async (req) => {
  const id = new URL(req.url).searchParams.get("id");
  const c = COURSES[id];
  if (!c || !PAGES[id]) return json({ error: "Unknown course." }, 404);
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  let access = isAdminEmail(user.email) ? { admin: true } : null;
  if (!access) {
    const { data, error } = await admin().from("course_purchases").select("access_until")
      .eq("user_id", user.id).eq("course_id", id).eq("status", "active").gt("access_until", new Date().toISOString())
      .order("access_until", { ascending: false }).limit(1);
    if (error) return json({ error: "Could not check your purchase. Please try again." }, 500);
    if (data && data.length) access = { until: data[0].access_until };
  }
  const open = String(process.env.STRIPE_SECRET_KEY || "").startsWith("sk_live");
  if (!access) return json({ error: "No access yet.", price: c.price, name: c.name, open }, 402);
  return json({ html: PAGES[id], access });
};
export const config = { path: "/api/course" };
