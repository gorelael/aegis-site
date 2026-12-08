// Starts a Stripe Checkout for the one-time purchase.
import { stripe, admin, siteUrl, json, userFrom, env } from "./_shared.mjs";
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const user = await userFrom(req);
  if (!user) return json({ error: "Please sign in first." }, 401);
  const s = stripe();
  const db = admin();
  const { data: existing } = await db.from("subscriptions").select("stripe_customer_id,status,current_period_end").eq("user_id", user.id).maybeSingle();
  if (existing?.status === "active" && (!existing.current_period_end || new Date(existing.current_period_end) > new Date()))
    return json({ error: "You already have access." }, 409);
  let customer = existing?.stripe_customer_id;
  if (!customer) {
    const c = await s.customers.create({ email: user.email, metadata: { supabase_user_id: user.id } });
    customer = c.id;
    await db.from("subscriptions").upsert({ user_id: user.id, stripe_customer_id: customer, status: "none" });
  }
  const session = await s.checkout.sessions.create({
    mode: "payment",
    customer,
    client_reference_id: user.id,
    line_items: [{ price: env("STRIPE_PRICE_ID"), quantity: 1 }],
    allow_promotion_codes: true,
    payment_intent_data: { metadata: { supabase_user_id: user.id } },
    success_url: `${siteUrl()}/app/?checkout=success`,
    cancel_url: `${siteUrl()}/app/?checkout=cancel`,
  });
  return json({ url: session.url });
};
export const config = { path: "/api/checkout" };
