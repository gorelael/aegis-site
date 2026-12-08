-- Aegis CHP Part I study app: database schema
-- Paste this whole file into Supabase > SQL Editor > New query, then Run.

-- 1. Subscriptions (written only by the Stripe webhook, using the service key)
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text unique,
  stripe_subscription_id text,
  status text not null default 'none',
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.subscriptions enable row level security;
drop policy if exists "read own subscription" on public.subscriptions;
create policy "read own subscription" on public.subscriptions
  for select using (auth.uid() = user_id);

-- 2. Is the signed-in user a paying subscriber?
create or replace function public.is_subscriber()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.subscriptions s
    where s.user_id = auth.uid()
      and s.status in ('active','trialing')
      and (s.current_period_end is null or s.current_period_end > now() - interval '2 days')
  );
$$;

-- 3. Questions (readable only by subscribers)
create table if not exists public.questions (
  id text primary key,
  exam int not null,
  seq int not null,
  code text not null,
  topic text not null,
  diff text not null,
  type text not null,
  q text not null,
  o jsonb not null,
  a int not null,
  ex text not null,
  why jsonb not null,
  ref jsonb not null,
  vizp jsonb
);
create index if not exists questions_exam_seq on public.questions(exam, seq);
alter table public.questions enable row level security;
drop policy if exists "subscribers read questions" on public.questions;
create policy "subscribers read questions" on public.questions
  for select using (public.is_subscriber());

-- 4. Answers a user has given (their own progress)
create table if not exists public.attempts (
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  exam int not null,
  mode text not null check (mode in ('practice','exam')),
  choice int not null,
  correct boolean not null,
  created_at timestamptz not null default now()
);
create index if not exists attempts_user_exam on public.attempts(user_id, exam);
alter table public.attempts enable row level security;
drop policy if exists "own attempts read" on public.attempts;
create policy "own attempts read" on public.attempts for select using (auth.uid() = user_id);
drop policy if exists "own attempts insert" on public.attempts;
create policy "own attempts insert" on public.attempts for insert
  with check (auth.uid() = user_id and public.is_subscriber());
drop policy if exists "own attempts delete" on public.attempts;
create policy "own attempts delete" on public.attempts for delete using (auth.uid() = user_id);

-- 5. Exam list with question counts (safe for anyone signed in: no question text)
create or replace view public.exam_summary with (security_invoker = false) as
  select exam, count(*)::int as n from public.questions group by exam order by exam;
grant select on public.exam_summary to authenticated;

-- 6. One-time purchase details (added for the $199 model)
alter table public.subscriptions add column if not exists stripe_payment_intent_id text;
alter table public.subscriptions add column if not exists amount_paid int;

-- 7. Reviews (written and moderated only through the server functions)
create table if not exists public.reviews (
  id bigserial primary key,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  display_name text not null,
  body text not null,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  reject_reason text,
  rebate_status text not null default 'none' check (rebate_status in ('none','issued','failed')),
  refund_id text,
  created_at timestamptz not null default now(),
  published_at timestamptz
);
alter table public.reviews enable row level security;
drop policy if exists "read own review" on public.reviews;
create policy "read own review" on public.reviews for select using (auth.uid() = user_id);

create or replace view public.public_reviews with (security_invoker = false) as
  select id, rating, display_name, body, published_at from public.reviews
  where status = 'published' order by published_at desc;
grant select on public.public_reviews to anon, authenticated;
