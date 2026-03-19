-- Create registrations table for event interest sign-ups
create table if not exists registrations (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table registrations enable row level security;

-- Allow anonymous inserts only (public sign-up, no reads without auth)
create policy "insert_only"
  on registrations
  for insert
  to anon
  with check (true);
