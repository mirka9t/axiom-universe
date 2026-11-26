-- =====================================================================
-- AXIOM — database schema for Supabase
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run again: it only creates what is missing.
--
-- Security model: only the Vercel function api/cloud.js (using the secret
-- service-role key) reads or writes these tables. Row Level Security is ON
-- with no policies, so the public "anon" key and the browser can't touch them.
-- =====================================================================

create extension if not exists pgcrypto;

-- Accounts --------------------------------------------------------------
create table if not exists public.axiom_users (
  id              uuid primary key default gen_random_uuid(),
  username        text not null unique check (username ~ '^[a-z0-9_.-]{3,20}$'),
  display_name    text not null default '',
  pass_hash       text not null,                       -- scrypt, never readable
  role            text not null default 'student' check (role in ('student','admin')),
  pro_until       timestamptz,                         -- Pro is active while this is in the future
  pro_plan        text,                                -- 'm', 'y' or 'gift'
  supporter       boolean not null default false,      -- confirmed donation
  banned          boolean not null default false,
  consent_version text,
  consent_at      timestamptz,
  created_at      timestamptz not null default now(),
  last_seen       timestamptz
);

-- Learning progress: one JSON document per account -----------------------
create table if not exists public.axiom_progress (
  user_id    uuid primary key references public.axiom_users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Card-transfer payments waiting for (or after) the admin's review ------
create table if not exists public.axiom_payments (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.axiom_users(id) on delete cascade,
  kind         text not null check (kind in ('m','y','donate')),
  amount       integer not null check (amount > 0),   -- in so'm
  promo        text,
  ref          text not null,                          -- what the payer writes in the transfer comment
  note         text,
  receipt_path text,                                   -- file in the private "receipts" bucket
  receipt_type text,
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note   text,
  reviewed_at  timestamptz,
  reviewed_by  text,
  created_at   timestamptz not null default now()
);
create index if not exists axiom_payments_status_idx on public.axiom_payments (status, created_at desc);
create index if not exists axiom_payments_user_idx   on public.axiom_payments (user_id, created_at desc);

-- Lock the tables: RLS on, no policies → no access with the public key ----
alter table public.axiom_users    enable row level security;
alter table public.axiom_progress enable row level security;
alter table public.axiom_payments enable row level security;
revoke all on public.axiom_users, public.axiom_progress, public.axiom_payments from anon, authenticated;

-- Private bucket for payment receipts (max 5 MB, images and PDF) --------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', false, 5242880, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------
-- AFTER you have created the account "admin_axiom" on your site, make it
-- the administrator by running this one line (SQL Editor → Run):
--
--   update public.axiom_users set role = 'admin' where username = 'admin_axiom';
--
-- Forgot the admin password? Ask another admin to reset it in the panel,
-- or delete the row and sign up again:
--   delete from public.axiom_users where username = 'admin_axiom';
-- ---------------------------------------------------------------------
