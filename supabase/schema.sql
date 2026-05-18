-- NOVA production MVP schema for Supabase PostgreSQL, Auth, Storage, and Realtime.
-- Run in the Supabase SQL editor, then enable Realtime on chats, chat_members,
-- messages, ai_summaries, and tasks from the project dashboard.

create extension if not exists "pgcrypto";

create type public.chat_type as enum ('dm', 'group', 'public');
create type public.member_role as enum ('owner', 'admin', 'member');
create type public.task_status as enum ('open', 'in_progress', 'done');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null,
  avatar_url text,
  headline text,
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.chats (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type public.chat_type not null default 'group',
  description text,
  is_discoverable boolean not null default false,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.chat_members (
  chat_id uuid not null references public.chats(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role public.member_role not null default 'member',
  last_read_message_id uuid,
  joined_at timestamptz not null default now(),
  primary key (chat_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  author_id uuid references public.users(id) on delete set null,
  body text not null,
  parent_message_id uuid references public.messages(id) on delete cascade,
  reactions jsonb not null default '{}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.ai_summaries (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  summary text not null,
  highlights jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  title text not null,
  status public.task_status not null default 'open',
  assignee_id uuid references public.users(id) on delete set null,
  source_message_id uuid references public.messages(id) on delete set null,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create index messages_chat_created_idx on public.messages(chat_id, created_at desc);
create index messages_parent_idx on public.messages(parent_message_id) where parent_message_id is not null;
create index chats_public_slug_idx on public.chats(slug) where is_discoverable = true;
create index tasks_chat_status_idx on public.tasks(chat_id, status);

alter table public.users enable row level security;
alter table public.chats enable row level security;
alter table public.chat_members enable row level security;
alter table public.messages enable row level security;
alter table public.ai_summaries enable row level security;
alter table public.tasks enable row level security;

create policy "Users can read public profiles" on public.users for select using (true);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

create policy "Members can read their chats" on public.chats for select using (
  is_discoverable or exists (
    select 1 from public.chat_members cm where cm.chat_id = id and cm.user_id = auth.uid()
  )
);
create policy "Authenticated users can create chats" on public.chats for insert with check (auth.uid() = created_by);

create policy "Members can read chat membership" on public.chat_members for select using (
  exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);
create policy "Users can join discoverable rooms" on public.chat_members for insert with check (
  user_id = auth.uid() and exists (select 1 from public.chats c where c.id = chat_id and c.is_discoverable)
);

create policy "Members can read messages" on public.messages for select using (
  exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);
create policy "Members can send messages" on public.messages for insert with check (
  author_id = auth.uid() and exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);

create policy "Members can read AI summaries" on public.ai_summaries for select using (
  exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);

create policy "Members can read tasks" on public.tasks for select using (
  exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);
create policy "Members can manage tasks" on public.tasks for all using (
  exists (select 1 from public.chat_members cm where cm.chat_id = chat_id and cm.user_id = auth.uid())
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, email, display_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
