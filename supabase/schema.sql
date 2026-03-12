-- Almost Home Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users primary key,
  display_name text,
  avatar_url text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table profiles enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Pets table
create table pets (
  id uuid primary key default gen_random_uuid(),
  rescuer_id uuid references profiles(id) not null,
  name text not null,
  species text not null check (species in ('dog', 'cat', 'other')),
  breed text,
  age text check (age in ('puppy', 'young', 'adult', 'senior')),
  gender text check (gender in ('male', 'female', 'unknown')),
  location text,
  description text,
  photos text[] default '{}',
  special_requirements jsonb default '{}',
  status text default 'available' check (status in ('available', 'pending', 'adopted')),
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table pets enable row level security;

-- Pets policies
create policy "Pets are viewable by everyone"
  on pets for select
  using (true);

create policy "Rescuers can insert their own pets"
  on pets for insert
  with check (auth.uid() = rescuer_id);

create policy "Rescuers can update their own pets"
  on pets for update
  using (auth.uid() = rescuer_id);

create policy "Rescuers can delete their own pets"
  on pets for delete
  using (auth.uid() = rescuer_id);

-- Questionnaires table
create table questionnaires (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid references pets(id) on delete cascade not null,
  rescuer_id uuid references profiles(id) not null,
  questions jsonb not null default '[]',
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table questionnaires enable row level security;

-- Questionnaires policies
create policy "Questionnaires are viewable by everyone"
  on questionnaires for select
  using (true);

create policy "Rescuers can manage their own questionnaires"
  on questionnaires for all
  using (auth.uid() = rescuer_id);

-- Applications table
create table applications (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid references questionnaires(id) not null,
  pet_id uuid references pets(id) not null,
  applicant_id uuid references profiles(id), -- null for external users
  contact_type text check (contact_type in ('email', 'phone', 'wechat')),
  contact_value text,
  answers jsonb not null,
  category_scores jsonb,
  total_score numeric,
  hard_requirements_met boolean default true,
  hard_fail_reasons text[] default '{}',
  status text default 'pending' check (status in ('pending', 'matched', 'rejected')),
  submitted_at timestamp with time zone default now()
);

-- Enable RLS
alter table applications enable row level security;

-- Applications policies
create policy "Applicants can view their own applications"
  on applications for select
  using (auth.uid() = applicant_id);

create policy "Rescuers can view applications for their pets"
  on applications for select
  using (
    exists (
      select 1 from pets
      where pets.id = applications.pet_id
      and pets.rescuer_id = auth.uid()
    )
  );

create policy "Anyone can submit applications"
  on applications for insert
  with check (true);

create policy "Rescuers can update applications for their pets"
  on applications for update
  using (
    exists (
      select 1 from pets
      where pets.id = applications.pet_id
      and pets.rescuer_id = auth.uid()
    )
  );

-- Likes table
create table likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) not null,
  pet_id uuid references pets(id) on delete cascade not null,
  created_at timestamp with time zone default now(),
  unique(user_id, pet_id)
);

-- Enable RLS
alter table likes enable row level security;

-- Likes policies
create policy "Users can view their own likes"
  on likes for select
  using (auth.uid() = user_id);

create policy "Rescuers can view likes on their pets"
  on likes for select
  using (
    exists (
      select 1 from pets
      where pets.id = likes.pet_id
      and pets.rescuer_id = auth.uid()
    )
  );

create policy "Users can manage their own likes"
  on likes for all
  using (auth.uid() = user_id);

-- Matches table
create table matches (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid references pets(id) not null,
  application_id uuid references applications(id) not null,
  rescuer_id uuid references profiles(id) not null,
  adopter_id uuid references profiles(id), -- null for external adopters
  adopter_contact jsonb,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table matches enable row level security;

-- Matches policies
create policy "Rescuers can view their matches"
  on matches for select
  using (auth.uid() = rescuer_id);

create policy "Adopters can view their matches"
  on matches for select
  using (auth.uid() = adopter_id);

create policy "Rescuers can create matches"
  on matches for insert
  with check (auth.uid() = rescuer_id);

-- Function to create profile on user signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Indexes for performance
create index idx_pets_rescuer_id on pets(rescuer_id);
create index idx_pets_status on pets(status);
create index idx_pets_species on pets(species);
create index idx_applications_pet_id on applications(pet_id);
create index idx_applications_applicant_id on applications(applicant_id);
create index idx_applications_status on applications(status);
create index idx_likes_user_id on likes(user_id);
create index idx_likes_pet_id on likes(pet_id);
create index idx_matches_rescuer_id on matches(rescuer_id);
create index idx_matches_adopter_id on matches(adopter_id);
