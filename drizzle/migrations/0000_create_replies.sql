create table public.replies (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  answer_1 text not null default '',
  answer_2 text not null default '',
  answer_3 text not null default '',
  letter text not null default '',
  voice_path text
);
create index replies_created_at_idx on public.replies (created_at desc, id);
revoke all on public.replies from anon, authenticated;
grant all on public.replies to service_role;
alter table public.replies enable row level security;

create table public.sign_in_attempts (
  key text primary key,
  attempts int not null,
  window_start timestamptz not null default now()
);
alter table public.sign_in_attempts enable row level security;
revoke all on public.sign_in_attempts from anon, authenticated;
grant all on public.sign_in_attempts to service_role;

create function public.take_sign_in_attempt(_key text, _limit int, _window interval)
returns boolean
language sql
set search_path = ''
as $$
  insert into public.sign_in_attempts as a (key, attempts) values (_key, 1)
  on conflict (key) do update set
    attempts = case when a.window_start < now() - _window then 1 else a.attempts + 1 end,
    window_start = case when a.window_start < now() - _window then now() else a.window_start end
  returning a.attempts <= _limit;
$$;
revoke execute on function public.take_sign_in_attempt from public, anon, authenticated;
grant execute on function public.take_sign_in_attempt to service_role;

create function public.return_sign_in_attempt(_key text)
returns void
language sql
set search_path = ''
as $$
  update public.sign_in_attempts set attempts = greatest(attempts - 1, 0) where key = _key;
$$;
revoke execute on function public.return_sign_in_attempt from public, anon, authenticated;
grant execute on function public.return_sign_in_attempt to service_role;