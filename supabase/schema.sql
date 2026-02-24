-- Enable extensions
create extension if not exists "uuid-ossp";

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text not null default 'user',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Spa owner details
create table if not exists public.spa_owners (
  id uuid primary key references public.profiles(id) on delete cascade,
  business_name text not null,
  slug text unique not null,
  bio text,
  services text[] default '{}',
  whatsapp text,
  is_whatsapp_enabled boolean default true,
  is_visible boolean default true,
  location text,
  cover_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Posts
create table if not exists public.posts (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references public.spa_owners(id) on delete cascade,
  title text not null,
  caption text,
  tags text[] default '{}',
  media_url text not null,
  created_at timestamptz default now()
);

-- Comments
create table if not exists public.comments (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  message text not null,
  created_at timestamptz default now()
);

-- Likes
create table if not exists public.likes (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(post_id, user_id)
);

-- Media
create table if not exists public.media (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references public.spa_owners(id) on delete cascade,
  file_url text not null,
  file_type text,
  created_at timestamptz default now()
);

-- Platform settings (single row)
create table if not exists public.platform_settings (
  id uuid primary key default uuid_generate_v4(),
  brand_name text,
  tagline text,
  primary_color text,
  secondary_color text,
  logo_url text,
  splash_headline text,
  splash_subheadline text,
  updated_at timestamptz default now()
);

-- Activity logs
create table if not exists public.activity_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  metadata jsonb,
  created_at timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.spa_owners enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.media enable row level security;
alter table public.platform_settings enable row level security;
alter table public.activity_logs enable row level security;

-- Profiles policies
create policy "Profiles are viewable by authenticated users" on public.profiles
for select using (auth.role() = 'authenticated');

create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
for insert with check (auth.uid() = id);

-- Spa owners policies
create policy "Spa owners are viewable by all" on public.spa_owners
for select using (true);

create policy "Spa owner can update own record" on public.spa_owners
for update using (auth.uid() = id);

create policy "Spa owner can insert own record" on public.spa_owners
for insert with check (auth.uid() = id);

-- Posts policies
create policy "Posts are viewable by all" on public.posts
for select using (true);

create policy "Spa owners can insert posts" on public.posts
for insert with check (auth.uid() = owner_id);

create policy "Spa owners can update own posts" on public.posts
for update using (auth.uid() = owner_id);

create policy "Spa owners can delete own posts" on public.posts
for delete using (auth.uid() = owner_id);

-- Comments policies
create policy "Comments are viewable by all" on public.comments
for select using (true);

create policy "Users can insert comments" on public.comments
for insert with check (auth.uid() = user_id);

create policy "Users can delete own comments" on public.comments
for delete using (auth.uid() = user_id);

-- Likes policies
create policy "Likes are viewable by all" on public.likes
for select using (true);

create policy "Users can like" on public.likes
for insert with check (auth.uid() = user_id);

create policy "Users can unlike" on public.likes
for delete using (auth.uid() = user_id);

-- Media policies
create policy "Media is viewable by all" on public.media
for select using (true);

create policy "Spa owners can upload media" on public.media
for insert with check (auth.uid() = owner_id);

-- Platform settings policies
create policy "Platform settings readable" on public.platform_settings
for select using (true);

create policy "Admins can update platform settings" on public.platform_settings
for update using (
  exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  )
);

-- Activity logs policies
create policy "Admins can view logs" on public.activity_logs
for select using (
  exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  )
);

-- Storage buckets
insert into storage.buckets (id, name, public)
values ('post-media', 'post-media', true)
on conflict do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict do nothing;

-- Storage policies
create policy "Public read for post media" on storage.objects
for select using (bucket_id = 'post-media');

create policy "Spa owners can upload post media" on storage.objects
for insert with check (
  bucket_id = 'post-media'
  and auth.role() = 'authenticated'
);

create policy "Public read for avatars" on storage.objects
for select using (bucket_id = 'avatars');

create policy "Users can upload avatars" on storage.objects
for insert with check (
  bucket_id = 'avatars'
  and auth.role() = 'authenticated'
);
