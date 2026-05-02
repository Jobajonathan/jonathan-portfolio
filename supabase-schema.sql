-- Run this in your Supabase project's SQL Editor
-- Project Settings → SQL Editor → New Query → paste → Run

create table if not exists posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  content       text not null default '',
  excerpt       text not null default '',
  category      text not null default 'Product Management',
  status        text not null default 'draft',  -- 'draft' | 'published'
  emoji         text not null default '📝',
  cover_url     text,
  published_at  timestamptz,
  created_at    timestamptz default now() not null,
  updated_at    timestamptz default now() not null
);

-- Row Level Security
alter table posts enable row level security;

-- Anyone can read published posts (public blog)
create policy "Public can read published posts"
  on posts for select
  using (status = 'published');

-- Service role can do everything (used by admin API routes)
-- This is automatic when using the service_role key — no extra policy needed.

-- Index for fast slug lookups
create index if not exists posts_slug_idx on posts (slug);
create index if not exists posts_category_idx on posts (category);
create index if not exists posts_status_idx on posts (status);
create index if not exists posts_published_at_idx on posts (published_at desc);
