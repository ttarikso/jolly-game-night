-- Secret Santa tables. Run once in the Supabase SQL editor (after schema.sql).
create table if not exists santa_exchanges (
  id uuid primary key,
  license_id uuid references licenses(id) on delete cascade,
  admin_token text not null unique,
  title text not null,
  event_date date,
  budget text not null default '',
  note text not null default '',
  exclusions jsonb not null default '[]',
  demo boolean not null default false,
  created_at timestamptz not null default now(),
  drawn_at timestamptz not null default now()
);
create index if not exists santa_exchanges_license_idx on santa_exchanges(license_id);

create table if not exists santa_participants (
  id uuid primary key,
  exchange_id uuid not null references santa_exchanges(id) on delete cascade,
  token text not null unique,
  name text not null,
  assigned_id uuid not null,
  wishlist jsonb not null default '{"items":[],"likes":"","dislikes":"","sizes":""}',
  opened_at timestamptz,
  updated_at timestamptz not null default now(),
  position int not null default 0
);
create index if not exists santa_participants_exchange_idx on santa_participants(exchange_id);

create table if not exists santa_questions (
  id uuid primary key,
  exchange_id uuid not null references santa_exchanges(id) on delete cascade,
  from_id uuid not null,
  to_id uuid not null,
  q text not null,
  a text,
  created_at timestamptz not null default now(),
  answered_at timestamptz
);
create index if not exists santa_questions_exchange_idx on santa_questions(exchange_id);

-- Server (service role) only.
alter table santa_exchanges enable row level security;
alter table santa_participants enable row level security;
alter table santa_questions enable row level security;
