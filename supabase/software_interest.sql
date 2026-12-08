-- Run once in the Supabase SQL editor (or as a migration) for the project
-- whose SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are set on Vercel.
create table if not exists public.software_interest (
  id            uuid primary key,
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 1 and 100),
  business_name text not null check (char_length(business_name) between 1 and 120),
  trade         text not null check (char_length(trade) between 1 and 80),
  email         text not null check (char_length(email) between 3 and 254),
  phone         text check (phone is null or char_length(phone) <= 20),
  tools         text[] not null check (cardinality(tools) between 1 and 6),
  price_band    text not null check (price_band in ('under-5', '5-10', '10-20', '20-plus')),
  consent       boolean not null check (consent = true),
  consent_text  text not null,
  ip_hash       text
);

create index if not exists software_interest_created_at_idx
  on public.software_interest (created_at desc);
create index if not exists software_interest_ip_hash_idx
  on public.software_interest (ip_hash, created_at desc);

-- Only the server (service role key) touches this table. With RLS enabled and
-- no policies, the public anon key cannot read or write it.
alter table public.software_interest enable row level security;
