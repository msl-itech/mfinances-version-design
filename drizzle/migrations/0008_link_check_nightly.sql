create table public.link_check_runs (
  id uuid primary key default gen_random_uuid(),
  checked_at timestamptz not null default now(),
  pages_checked integer not null default 0,
  links_checked integer not null default 0,
  broken jsonb not null default '[]'::jsonb
);
grant all on public.link_check_runs to service_role;
alter table public.link_check_runs enable row level security;

create table public.link_check_settings (
  id boolean primary key default true check (id),
  cron_secret text not null default encode(extensions.gen_random_bytes(32), 'hex')
);
revoke all on public.link_check_settings from public, anon, authenticated;
grant all on public.link_check_settings to service_role;
alter table public.link_check_settings enable row level security;
insert into public.link_check_settings default values;

create or replace function public.verify_link_check_secret(candidate text)
returns boolean language sql security definer set search_path = '' as $$
  select exists (select 1 from public.link_check_settings
    where candidate is not null and cron_secret = candidate);
$$;
revoke all on function public.verify_link_check_secret(text) from public, anon, authenticated;
grant execute on function public.verify_link_check_secret(text) to service_role;

select cron.schedule('link-check-nightly', '43 4 * * *', $cron$
  select net.http_post(
    url := 'https://dzyiutcbelljuddzduom.supabase.co/functions/v1/link-check',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'apikey', 'sb_publishable_ypq4ZbHeEfcsdn7CZILdKg_f7PTZFTZ',
      'x-cron-secret', (select cron_secret from public.link_check_settings)
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 140000
  );
$cron$);