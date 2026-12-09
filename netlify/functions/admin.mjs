// Owner-only dashboard data: sign-ups, purchases, study activity and recent Stripe payments.
// Only emails listed in ADMIN_EMAILS (comma-separated) may read it; default is the business inbox.
import { stripe, admin, json, userFrom } from "./_shared.mjs";

const admins = () =>
  (process.env.ADMIN_EMAILS || "info@aegishealthphysics.com")
    .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

export default async (req) => {
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  if (!admins().includes((user.email || "").toLowerCase()))
    return json({ error: "This account is not an administrator." }, 403);

  const db = admin();
  const out = { generatedAt: new Date().toISOString(), problems: [] };

  // Accounts
  let users = [];
  try {
    for (let page = 1; page <= 10; page++) {
      const { data, error } = await db.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw error;
      users = users.concat(data.users);
      if (data.users.length < 1000) break;
    }
  } catch (e) { out.problems.push("Accounts: " + e.message); }

  // Purchases and study activity
  const { data: subs, error: subErr } = await db.from("subscriptions").select("*");
  if (subErr) out.problems.push("Purchases: " + subErr.message);
  const { data: atts, error: attErr } = await db.from("attempts").select("user_id,correct,mode,created_at").order("created_at", { ascending: false }).limit(5000);
  if (attErr) out.problems.push("Study activity: " + attErr.message);

  const subBy = new Map((subs || []).map((s) => [s.user_id, s]));
  const actBy = new Map();
  for (const a of atts || []) {
    const r = actBy.get(a.user_id) || { answered: 0, correct: 0, last: null };
    r.answered++; if (a.correct) r.correct++;
    if (!r.last || a.created_at > r.last) r.last = a.created_at;
    actBy.set(a.user_id, r);
  }
  const now = Date.now();
  const hasAccess = (s) => s && ["active", "trialing"].includes(s.status) && (!s.current_period_end || new Date(s.current_period_end).getTime() > now);

  out.students = users.map((u) => {
    const s = subBy.get(u.id), a = actBy.get(u.id);
    return {
      email: u.email, joined: u.created_at, lastSignIn: u.last_sign_in_at || null,
      confirmed: !!u.email_confirmed_at, status: s?.status || "none", access: hasAccess(s),
      accessUntil: s?.current_period_end || null, paid: s?.amount_paid ?? null,
      answered: a?.answered || 0, correct: a?.correct || 0, lastStudied: a?.last || null,
    };
  }).sort((x, y) => (y.joined || "").localeCompare(x.joined || ""));

  // Stripe payments (most recent 50)
  try {
    const s = stripe();
    const list = await s.charges.list({ limit: 50 });
    out.stripeMode = list.data[0] ? (list.data[0].livemode ? "live" : "test") : ((process.env.STRIPE_SECRET_KEY || "").startsWith("sk_live") ? "live" : "test");
    out.payments = list.data.map((c) => ({
      date: new Date(c.created * 1000).toISOString(), amount: c.amount, currency: c.currency,
      email: c.billing_details?.email || c.receipt_email || null, status: c.status,
      refunded: c.amount_refunded, paid: c.paid,
    }));
  } catch (e) { out.problems.push("Stripe: " + e.message); out.payments = []; }

  const ok = out.payments.filter((p) => p.paid && p.status === "succeeded");
  const d30 = now - 30 * 864e5;
  out.totals = {
    accounts: out.students.length,
    withAccess: out.students.filter((s) => s.access).length,
    revenue: ok.reduce((t, p) => t + p.amount - p.refunded, 0),
    revenue30: ok.filter((p) => new Date(p.date).getTime() > d30).reduce((t, p) => t + p.amount - p.refunded, 0),
    refunds: ok.filter((p) => p.refunded > 0).length,
    answered: (atts || []).length,
    activeStudents30: [...actBy.values()].filter((r) => r.last && new Date(r.last).getTime() > d30).length,
  };
  return json(out);
};
export const config = { path: "/api/admin" };
