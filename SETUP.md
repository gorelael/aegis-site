# Aegis study app: setup checklist

How it works:
- **Website and payment code:** Netlify, built from a private GitHub repo. Drag-and-drop uploads can't run the payment code.
- **Logins, questions and progress:** Supabase. Questions can only be read by an account with an active subscription.
- **Billing:** a one-time $199 payment through Stripe Checkout, for 12 months of access. Start in test mode.

## Progress (Dec 8, 2026)
- [x] GitHub repo gorelael/aegis-site created, connected, code pushed
- [x] Supabase project "aegis" created; schema run; 1,200 questions loaded and verified (150 per exam)
- [x] Supabase: confirm email off, min password 8, Site URL and redirect URL set
- [x] Supabase URL, publishable key and secret key saved in Proton Pass
- [ ] **Next: Step 11, create the Stripe account (test mode)**, then product, key, webhook, receipts
- [x] Netlify: repo linked, environment variables added (commits must be authored as gorelael: the free plan blocks other Git contributors)
- [ ] Netlify: enable forms
- [ ] Test purchase with card 4242 4242 4242 4242
- Queued after paywall: charts only on conceptual questions; clarify the "take away" feature and use it as a selling point

## Accounts (all free to start)
1. **GitHub:** create a free account, then connect it in claude.ai Settings → Connectors so Claude can push the code to a private repo.
2. **Supabase:** create a project. Region: US East.
3. **Stripe:** create an account and stay in **Test mode**.

## Supabase
1. SQL Editor → paste `supabase/schema.sql` → Run.
2. SQL Editor → paste each `seed_exam1.sql` … `seed_exam8.sql` → Run. You get 1,200 questions.
3. Authentication → Sign In / Providers → Email:
   - For launch, either turn **Confirm email** off,
   - or set up custom SMTP, because the built-in email sender is heavily rate-limited.
4. Authentication → URL Configuration:
   - Site URL = `https://aegishealthphysics.com`
   - Add redirect URL `https://aegishealthphysics.com/app/`
5. Project Settings → API: copy the **Project URL**, the **anon** key and the **service_role** key. Keep service_role secret.

## Stripe (test mode)
1. Product catalog → Add product: "CHP Part I Prep, 12 months", **one-off** price $199. Copy the **price ID** (`price_…`).
2. Developers → API keys: copy the **secret key** (`sk_test_…`).
3. Developers → Webhooks → Add endpoint:
   - URL: `https://aegishealthphysics.com/api/stripe-webhook`
   - Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`
   - Copy the **signing secret** (`whsec_…`).
4. Settings → Emails: turn on "Successful payments" so buyers get a receipt.

## Netlify
1. Site configuration → Build & deploy → Link repository → choose the GitHub repo.
   - Publish directory: `public`
   - Build command: leave it empty
2. Site configuration → Environment variables. Add:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRICE_ID`
   - `STRIPE_WEBHOOK_SECRET`
   - Optional: `ACCESS_DAYS` (default 365)
3. Deploys → Trigger deploy.
4. Forms → enable form detection, so the CHP launch-list sign-ups are saved.

## Test
1. Visit /app/ and create an account. You should see the Subscribe screen.
2. Pay with test card `4242 4242 4242 4242`, any future date, any CVC. You return to /app/ with all 8 exams unlocked.
3. In Stripe, fully refund a test payment. That account should lock.

## Going live later
Switch Stripe to live mode and create the live product, key and webhook.

Ask your accountant about sales tax on the $199 sale. Then update the three `STRIPE_` variables in Netlify and redeploy.

Upgrade Supabase to Pro ($25/mo) at about 4 subscribers.
