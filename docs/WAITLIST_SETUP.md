# Waitlist Setup (Supabase)

The Coming Soon waitlist signup endpoint (`POST /api/notify`) stores subscriber emails in a single Postgres table in Supabase using server-only credentials. Launch broadcast emails are intentionally kept out of this repository and should be sent from a separate standalone mailer tool on launch day.

## 1. Environment Variables

Configure these server-only variables in `.env.local` for local testing and in **Vercel → Project Settings → Environment Variables** for Production:

```env
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

- Never prefix either variable with `NEXT_PUBLIC_`.
- Never commit `.env.local` or real API keys to Git.

## 2. Database Schema

Run the following SQL in the Supabase SQL Editor to create the table, enforce lowercase unique emails, lock down access via Row-Level Security (so only `service_role` can read or write), and index pending subscribers for launch-day queries:

```sql
create table if not exists public.waitlist_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(trim(email))),
  created_at timestamptz not null default now(),
  notified_at timestamptz
);

alter table public.waitlist_subscribers enable row level security;

create index if not exists idx_waitlist_subscribers_unnotified
  on public.waitlist_subscribers (created_at)
  where notified_at is null;
```

## 3. Endpoint Behavior (`POST /api/notify`)

- `201 Created`: New subscriber stored in `waitlist_subscribers`.
- `200 OK`: Email already exists (`already_subscribed`), or honeypot triggered silently.
- `400 Bad Request`: Invalid JSON payload or malformed email address.
- `429 Too Many Requests`: Rate limit exceeded (5 requests per 10 minutes per IP; includes `Retry-After`).
- `500 Internal Server Error`: Missing server environment variables or upstream Supabase error.

## 4. Querying Pending Subscribers on Launch Day

From your separate mailer tool (using `service_role`), select pending addresses and update `notified_at` after each successful send:

```sql
select id, email, created_at
from public.waitlist_subscribers
where notified_at is null
order by created_at asc;
```

