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

  // Actions: give or remove free study-app access (owner comp, testers, partners).
  if (req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email || user.email).trim().toLowerCase();
    let target = null;
    for (let page = 1; page <= 10 && !target; page++) {
      const { data, error } = await db.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) return json({ error: error.message }, 500);
      target = data.users.find((u) => (u.email || "").toLowerCase() === email);
      if (data.users.length < 1000) break;
    }
    if (!target) return json({ error: `No account found for ${email}. They need to create one at /app first.` }, 404);
    if (body.action === "grant") {
      const until = new Date(Date.now() + (Number(body.days) || 365) * 864e5).toISOString();
      const { error } = await db.from("subscriptions").upsert({ user_id: target.id, status: "active", current_period_end: until, amount_paid: 0, updated_at: new Date().toISOString() });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true, message: `Free access given to ${email} until ${until.slice(0, 10)}.` });
    }
    if (body.action === "revoke") {
      const { error } = await db.from("subscriptions").update({ status: "revoked", updated_at: new Date().toISOString() }).eq("user_id", target.id);
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true, message: `Access removed for ${email}.` });
    }
    return json({ error: "Unknown action." }, 400);
  }

  const out = { generatedAt: new Date().toISOString(), problems: [] };
  // Links to every course and tool, shown only to administrators.
  const pv = "/preview-ed1e532c/";
  out.materials = [
    { name: "Training course catalog (preview)", url: pv, note: "All courses, unlisted" },
    { name: "Radiation Safety for Hospital Ancillary Staff", url: pv + "ancillary-staff.html", note: "Course 1" },
    { name: "Radiopharmaceutical Therapy Safety for Clinical Staff", url: pv + "rpt-safety.html", note: "Course 2" },
    { name: "DOT Hazmat Shipper Training: Radioactive Materials", url: "/courses/dot-ram/", note: "Paid course, $75 (you have free access)" },
    { name: "X-ray: Georgia Medical", url: "/courses/xr-ga-med/", note: "X-ray operator course" },
    { name: "X-ray: Georgia Dental", url: "/courses/xr-ga-dent/", note: "X-ray operator course" },
    { name: "X-ray: Georgia Veterinary", url: "/courses/xr-ga-vet/", note: "X-ray operator course" },
    { name: "X-ray: Alabama", url: "/courses/xr-al/", note: "X-ray operator course" },
    { name: "X-ray: South Carolina Veterinary", url: "/courses/xr-sc-vet/", note: "X-ray operator course" },
    { name: "X-ray: Kentucky Dental", url: "/courses/xr-ky-dent/", note: "Pending board confirmation" },
    { name: "X-ray: Tennessee", url: "/courses/xr-tn/", note: "Pending board approval" },
    { name: "X-ray: Mississippi", url: "/courses/xr-ms/", note: "Pending board approval" },
    { name: "CHP Part I study app", url: "/app/", note: "If locked, use Give free access below" },
    { name: "CHP free sample (10 questions)", url: "/chp/sample/", note: "Public" },
  ];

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

  // Training course sales and completions
  const emailOf = new Map(users.map((u) => [u.id, u.email]));
  const { data: cp, error: cpErr } = await db.from("course_purchases").select("*").order("created_at", { ascending: false }).limit(500);
  if (cpErr) out.problems.push("Course sales: " + cpErr.message);
  out.coursePurchases = (cp || []).map((r) => ({ date: r.created_at, email: emailOf.get(r.user_id) || "", course: r.course_id, amount: r.amount_paid, status: r.status, until: r.access_until }));
  const { data: cc, error: ccErr } = await db.from("course_completions").select("*").order("completed_at", { ascending: false }).limit(500);
  if (ccErr) out.problems.push("Course completions: " + ccErr.message);
  out.completions = (cc || []).map((r) => ({ date: r.completed_at, name: r.full_name, email: r.email, employer: r.employer, course: r.course_id, track: r.track, score: r.score, total: r.total, cert: r.certificate_id }));

  const { data: pg, error: pgErr } = await db.from("course_progress").select("*").order("updated_at", { ascending: false }).limit(500);
  if (pgErr) out.problems.push("Course progress: " + pgErr.message);
  out.progress = (pg || []).map((r) => ({ date: r.updated_at, email: emailOf.get(r.user_id) || "", course: r.course_id, modules: (r.data?.done || []).filter((x) => x < 10).length, score: r.data?.score ?? null, passed: (r.data?.done || []).includes(10), hours: r.data?.secs ? Math.round(Object.values(r.data.secs).reduce((a, b) => a + b, 0) / 360) / 10 : null }));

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
