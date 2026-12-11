// Receives Stripe events: grants access after payment, removes it after a full refund.
import { stripe, env, json, admin } from "./_shared.mjs";
import { randomBytes } from "node:crypto";
import { COURSES } from "./_courses.mjs";
const accessDays = () => Number(process.env.ACCESS_DAYS || 365);
export default async (req) => {
  const s = stripe();
  const body = await req.text();
  let event;
  try {
    event = s.webhooks.constructEvent(body, req.headers.get("stripe-signature"), env("STRIPE_WEBHOOK_SECRET"));
  } catch (e) {
    return json({ error: `Bad signature: ${e.message}` }, 400);
  }
  const db = admin();
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const cs = event.data.object;
      const courseId = cs.metadata && cs.metadata.course_id;
      const seats = Number((cs.metadata && cs.metadata.seats) || 1);
      if (courseId && cs.payment_status === "paid" && cs.client_reference_id && cs.metadata.license === "1") {
        // Facility license: one shareable code (idempotent on retries via the unique session id).
        const lic = (COURSES[courseId] && COURSES[courseId].license) || { days: 365 };
        const { data: have } = await db.from("facility_licenses").select("code").eq("stripe_session_id", cs.id).maybeSingle();
        if (!have) {
          const { error } = await db.from("facility_licenses").insert({
            code: "FAC-" + randomBytes(4).toString("hex").toUpperCase(),
            course_id: courseId,
            facility_name: String(cs.metadata.facility || "Facility").slice(0, 120),
            status: "active",
            buyer_id: cs.client_reference_id,
            buyer_email: cs.customer_email || cs.customer_details?.email || null,
            stripe_session_id: cs.id,
            stripe_payment_intent_id: typeof cs.payment_intent === "string" ? cs.payment_intent : cs.payment_intent?.id,
            valid_until: new Date(Date.now() + lic.days * 86400000).toISOString(),
          });
          if (error) throw error;
        }
      } else if (courseId && cs.payment_status === "paid" && cs.client_reference_id && seats > 1) {
        // Group order: one redeemable code per seat (idempotent on retries).
        const { data: have } = await db.from("course_seats").select("code").eq("stripe_session_id", cs.id);
        const need = seats - ((have && have.length) || 0);
        const rows = [];
        for (let i = 0; i < need; i++) rows.push({
          code: "AEG-" + randomBytes(4).toString("hex").toUpperCase(),
          course_id: courseId,
          buyer_id: cs.client_reference_id,
          buyer_email: cs.customer_email || cs.customer_details?.email || null,
          stripe_session_id: cs.id,
          stripe_payment_intent_id: typeof cs.payment_intent === "string" ? cs.payment_intent : cs.payment_intent?.id,
        });
        if (rows.length) { const { error } = await db.from("course_seats").insert(rows); if (error) throw error; }
      } else if (courseId && cs.payment_status === "paid" && cs.client_reference_id) {
        const days = (COURSES[courseId] && COURSES[courseId].days) || 365;
        const { error } = await db.from("course_purchases").upsert({
          user_id: cs.client_reference_id,
          course_id: courseId,
          stripe_session_id: cs.id,
          stripe_payment_intent_id: typeof cs.payment_intent === "string" ? cs.payment_intent : cs.payment_intent?.id,
          amount_paid: cs.amount_total,
          status: "active",
          access_until: new Date(Date.now() + days * 86400000).toISOString(),
        }, { onConflict: "stripe_session_id" });
        if (error) throw error;
      } else if (cs.mode === "payment" && cs.payment_status === "paid" && cs.client_reference_id) {
        const until = new Date(Date.now() + accessDays() * 86400000).toISOString();
        const { error } = await db.from("subscriptions").upsert({
          user_id: cs.client_reference_id,
          stripe_customer_id: typeof cs.customer === "string" ? cs.customer : cs.customer?.id,
          stripe_payment_intent_id: typeof cs.payment_intent === "string" ? cs.payment_intent : cs.payment_intent?.id,
          amount_paid: cs.amount_total,
          status: "active",
          current_period_end: until,
          updated_at: new Date().toISOString(),
        });
        if (error) throw error;
      }
    } else if (event.type === "charge.refunded") {
      const ch = event.data.object;
      if (ch.refunded) { // fully refunded: remove access (a partial refund does not)
        const pi = typeof ch.payment_intent === "string" ? ch.payment_intent : ch.payment_intent?.id;
        const { error } = await db.from("subscriptions").update({ status: "refunded", updated_at: new Date().toISOString() }).eq("stripe_payment_intent_id", pi);
        if (error) throw error;
        const { error: e2 } = await db.from("course_purchases").update({ status: "refunded" }).eq("stripe_payment_intent_id", pi);
        if (e2) throw e2;
        const { error: e3 } = await db.from("course_seats").update({ status: "refunded" }).eq("stripe_payment_intent_id", pi);
        if (e3) throw e3;
        const { error: e4 } = await db.from("facility_licenses").update({ status: "refunded" }).eq("stripe_payment_intent_id", pi);
        if (e4) throw e4;
      }
    }
  } catch (e) {
    console.error(e);
    return json({ error: "Handler failed" }, 500); // Stripe will retry
  }
  return json({ received: true });
};
export const config = { path: "/api/stripe-webhook" };
