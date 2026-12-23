-- Run once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create table if not exists public.enquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  city text,
  email text not null,
  phone text,
  company text,
  service text,
  message text not null,
  files jsonb not null default '[]'::jsonb,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  admin_email_sent boolean not null default false,
  visitor_email_sent boolean not null default false,
  email_error text
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_email_created_at_idx on public.enquiries (email, created_at desc);

-- No policies are defined, so only the server (secret key) can read or write.
alter table public.enquiries enable row level security;

-- Newer Supabase projects don't grant table access by default; anon/authenticated stay without access.
grant select, insert, update, delete on table public.enquiries to service_role;

-- Private bucket; Supabase itself rejects files over 10 MB or of other types.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('enquiry-files', 'enquiry-files', false, 10485760, array['image/*', 'application/pdf'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

