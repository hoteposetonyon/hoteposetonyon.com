create table if not exists public.portfolio_reviews (
id bigint generated always as identity primary key,
name text not null check (char_length(name) between 2 and 70),
rating smallint not null check (rating between 1 and 5),
message text not null check (char_length(message) between 8 and 1200),
status text not null default 'pending' check (status in ('pending','approved','rejected')),
created_at timestamptz not null default now()
);
alter table public.portfolio_reviews enable row level security;
revoke all on public.portfolio_reviews from anon, authenticated;
grant all on public.portfolio_reviews to service_role;
