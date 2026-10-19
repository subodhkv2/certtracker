-- 016: leads table for marketing lead capture (free template downloads, etc.)
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null,
  source text not null default 'unknown',
  created_at timestamptz not null default now()
);

create index if not exists leads_email_idx on leads (email);
create index if not exists leads_source_idx on leads (source);
create index if not exists leads_created_at_idx on leads (created_at desc);

alter table leads enable row level security;

-- Service role (API routes) can insert; no public read. Owners can view via dashboard.
create policy "service_role_insert_leads"
  on leads for insert
  to service_role
  with check (true);
