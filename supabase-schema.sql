-- ============================================================================
-- Jobs and Career-Punjab | Hardened Supabase Schema, RLS Policies & Seed Data
-- ============================================================================
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE (stores full user details linked to auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text default '',
  district text default '',
  state text default 'Punjab',
  qualification text default '',
  date_of_birth date,
  preferred_categories text[] default '{}',
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Helper function to check if the current user is an admin (avoids RLS recursion)
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Prevent non-admin users from elevating their own role
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.role is distinct from old.role then
    if (select auth.uid()) is not null and not public.is_admin() then
      raise exception 'Only administrators can change account roles.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

revoke execute on function public.protect_profile_role() from public, anon, authenticated;

-- Auto-create profile row when a user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cats text[];
  v_dob date;
begin
  if jsonb_typeof(new.raw_user_meta_data -> 'preferred_categories') = 'array' then
    select array_agg(elem)
      into v_cats
      from jsonb_array_elements_text(new.raw_user_meta_data -> 'preferred_categories') as elem;
  else
    v_cats := '{}';
  end if;

  begin
    if coalesce(new.raw_user_meta_data ->> 'date_of_birth', '') <> '' then
      v_dob := (new.raw_user_meta_data ->> 'date_of_birth')::date;
    end if;
  exception when others then
    v_dob := null;
  end;

  insert into public.profiles (
    id, email, full_name, phone, district, state,
    qualification, date_of_birth, preferred_categories, role
  )
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'district', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'state', ''), 'Punjab'),
    coalesce(new.raw_user_meta_data ->> 'qualification', ''),
    v_dob,
    coalesce(v_cats, '{}'),
    'user'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.handle_new_user() from public, anon, authenticated;

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile or admins view all" on public.profiles;
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or public.is_admin());

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id and role = 'user');

drop policy if exists "Users can update own profile or admins update all" on public.profiles;
create policy "Users can update own profile or admins update all"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id or public.is_admin())
  with check ((select auth.uid()) = id or public.is_admin());

-- ----------------------------------------------------------------------------
-- 2. JOBS TABLE (publicly readable, admin-only write)
-- ----------------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  department text not null,
  category text not null default 'Clerk & SSC' check (
    category in ('Police', 'Teaching', 'Health', 'Banking', 'Clerk & SSC', 'Railways', 'Private')
  ),
  location text not null default 'Punjab',
  vacancies integer check (vacancies is null or vacancies >= 0),
  qualification text not null,
  salary text default 'As per official norms',
  age_limit text default '18 to 37 years',
  application_fee text default 'Check official notification',
  advertisement_no text default '',
  posted_date date not null default current_date,
  last_date date not null,
  exam_date text default '',
  status text not null default 'Open' check (status in ('Open', 'Closing Soon', 'Closed')),
  selection_process text default '',
  how_to_apply text default 'Click the Apply Online button to visit the official recruitment portal and submit your application before the last date.',
  description text default '',
  apply_url text not null check (apply_url ~* '^https?://'),
  notification_url text default '' check (notification_url = '' or notification_url ~* '^https?://'),
  official_website_url text default '' check (official_website_url = '' or official_website_url ~* '^https?://'),
  image_url text default '',
  is_featured boolean not null default false,
  apply_clicks integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_jobs_category on public.jobs(category);
create index if not exists idx_jobs_last_date on public.jobs(last_date);
create index if not exists idx_jobs_status on public.jobs(status);
create index if not exists idx_jobs_featured on public.jobs(is_featured);
create index if not exists idx_jobs_created_by on public.jobs(created_by);

drop trigger if exists trg_jobs_updated_at on public.jobs;
create trigger trg_jobs_updated_at
  before update on public.jobs
  for each row execute function public.set_updated_at();

alter table public.jobs enable row level security;

drop policy if exists "Anyone can read jobs" on public.jobs;
create policy "Anyone can read jobs"
  on public.jobs for select
  to anon, authenticated
  using (true);

drop policy if exists "Only admins can insert jobs" on public.jobs;
create policy "Only admins can insert jobs"
  on public.jobs for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Only admins can update jobs" on public.jobs;
create policy "Only admins can update jobs"
  on public.jobs for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Only admins can delete jobs" on public.jobs;
create policy "Only admins can delete jobs"
  on public.jobs for delete
  to authenticated
  using (public.is_admin());

-- Safe counter RPC for authenticated apply clicks
create or replace function public.track_apply_click(p_job_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    return;
  end if;
  update public.jobs
  set apply_clicks = apply_clicks + 1
  where id = p_job_id;
end;
$$;

revoke execute on function public.track_apply_click(uuid) from public, anon;
grant execute on function public.track_apply_click(uuid) to authenticated;

-- ----------------------------------------------------------------------------
-- 3. SAVED JOBS TABLE (user bookmarks)
-- ----------------------------------------------------------------------------
create table if not exists public.saved_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, job_id)
);

create index if not exists idx_saved_jobs_job_id on public.saved_jobs(job_id);
create index if not exists idx_saved_jobs_user_id on public.saved_jobs(user_id);

alter table public.saved_jobs enable row level security;

drop policy if exists "Users manage own saved jobs" on public.saved_jobs;
drop policy if exists "Users can view own saved jobs" on public.saved_jobs;
drop policy if exists "Users can insert own saved jobs" on public.saved_jobs;
drop policy if exists "Users can delete own saved jobs" on public.saved_jobs;

create policy "Users can view own saved jobs"
  on public.saved_jobs for select
  to authenticated
  using ((select auth.uid()) = user_id or public.is_admin());

create policy "Users can insert own saved jobs"
  on public.saved_jobs for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own saved jobs"
  on public.saved_jobs for delete
  to authenticated
  using ((select auth.uid()) = user_id or public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. APPLICATIONS TABLE (tracks when a signed-in user clicks Apply Online)
-- ----------------------------------------------------------------------------
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  apply_url text not null,
  clicked_at timestamptz not null default now(),
  unique(user_id, job_id)
);

create index if not exists idx_applications_job_id on public.applications(job_id);
create index if not exists idx_applications_user_id on public.applications(user_id);

alter table public.applications enable row level security;

drop policy if exists "Users can view own applications or admins view all" on public.applications;
create policy "Users can view own applications or admins view all"
  on public.applications for select
  to authenticated
  using ((select auth.uid()) = user_id or public.is_admin());

drop policy if exists "Users can record own applications" on public.applications;
create policy "Users can record own applications"
  on public.applications for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own applications" on public.applications;
create policy "Users can update own applications"
  on public.applications for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Admins can delete applications" on public.applications;
create policy "Admins can delete applications"
  on public.applications for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. SITE SETTINGS TABLE (editable ticker & contact info from admin panel)
-- ----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  ticker_text text not null default 'Welcome to Jobs and Career-Punjab! Register free to bookmark jobs, track your official applications & get verified government and private job alerts.',
  contact_email text default 'support@jobsandcareerpunjab.in',
  contact_phone text default '+91 98765 00000',
  telegram_url text default '',
  youtube_url text default '',
  whatsapp_url text default '',
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "Anyone can read site settings" on public.site_settings;
create policy "Anyone can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Only admins can update site settings" on public.site_settings;
create policy "Only admins can update site settings"
  on public.site_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Only admins can insert site settings" on public.site_settings;
create policy "Only admins can insert site settings"
  on public.site_settings for insert
  to authenticated
  with check (public.is_admin());

-- Explicit Data API role grants (safe because RLS is enabled on every table)
grant usage on schema public to anon, authenticated;
grant select on public.jobs, public.site_settings to anon, authenticated;
grant insert, update, delete on public.jobs, public.site_settings to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.saved_jobs to authenticated;
grant select, insert, update, delete on public.applications to authenticated;

-- ----------------------------------------------------------------------------
-- 6. SAMPLE SEED JOBS (edit or remove anytime from Admin Panel)
-- ----------------------------------------------------------------------------
insert into public.jobs (
  title, department, category, location, vacancies, qualification,
  salary, age_limit, application_fee, advertisement_no,
  posted_date, last_date, exam_date, status, selection_process,
  how_to_apply, description, apply_url, notification_url, official_website_url,
  image_url, is_featured
)
select * from (values
  (
    'Punjab Police Constable Recruitment 2027',
    'Punjab Police Department',
    'Police',
    'All Districts, Punjab',
    1746,
    '12th Pass (with Punjabi up to Matric)',
    'Rs. 19,900 / month (Initial Pay)',
    '18 to 28 years (relaxation as per Govt rules)',
    'Gen: Rs. 1,150 | SC/ST/BC: Rs. 650 | Ex-Servicemen: Rs. 500',
    'PP/CONST/2027/01',
    current_date - 5,
    current_date + 28,
    'To be announced on official portal',
    'Open',
    E'1. Computer Based Test (CBT)\n2. Physical Measurement Test (PMT)\n3. Physical Screening Test (PST)\n4. Document Verification & Medical',
    'Visit the official Punjab Police recruitment portal using the Apply Online button, register with mobile/email, upload required documents, pay the application fee online, and download the confirmation slip.',
    'Punjab Police invites online applications from eligible male and female candidates for District and Armed Police Cadre Constable posts. Verify full eligibility, height/chest standards, and district preferences in the official notification PDF before applying.',
    'https://www.punjabpolice.gov.in/',
    'https://www.punjabpolice.gov.in/',
    'https://www.punjabpolice.gov.in/',
    'assets/cat-police.jpg',
    true
  ),
  (
    'PSSSB Clerk & Data Entry Operator Posts',
    'Subordinate Services Selection Board, Punjab',
    'Clerk & SSC',
    'Mohali / Across Punjab',
    420,
    'Graduate + 120 hrs Computer Course (ISO certified)',
    'Rs. 19,900 - 63,200 (Pay Level 2)',
    '18 to 37 years',
    'Gen: Rs. 1,000 | SC/BC/EWS: Rs. 250 | Ex-Servicemen: Rs. 200',
    'PSSSB/ADVT/04/2027',
    current_date - 8,
    current_date + 6,
    'Tentative: Q1 2027',
    'Closing Soon',
    E'1. Written Objective Examination\n2. Punjabi & English Typing Test (30 WPM)\n3. Counselling & Document Verification',
    'Click Apply Online to redirect to the official PSSSB portal. Fill personal, educational, and category details accurately and submit fee before the closing date.',
    'Online applications are invited for Clerk, Clerk-cum-Data Entry Operator, and IT Clerk vacancies across various Punjab State Government departments.',
    'https://sssb.punjab.gov.in/',
    'https://sssb.punjab.gov.in/',
    'https://sssb.punjab.gov.in/',
    'assets/cat-office.jpg',
    true
  ),
  (
    'Master Cadre & ETT Teacher Recruitment',
    'Department of School Education, Punjab',
    'Teaching',
    'Punjab State Schools',
    680,
    'Graduate + B.Ed / ETT & PSTET Qualified',
    'Rs. 35,400 / month (Initial Pay)',
    '18 to 37 years (age relaxation applicable)',
    'Gen/OBC: Rs. 1,000 | SC/ST: Rs. 500',
    'EDU/PB/MC/2027/02',
    current_date - 3,
    current_date + 35,
    'As notified by Education Recruitment Board',
    'Open',
    E'1. Subject-specific Written Examination\n2. Merit List Preparation\n3. Scrutiny of Original Documents',
    'Use the Apply Online link to open the official Education Recruitment Board Punjab website. Register, select subject category, upload scanned certificates, and submit online.',
    'Recruitment for Science, Mathematics, English, Punjabi, and Social Studies teachers under the Department of School Education, Punjab.',
    'https://educationrecruitmentboard.com/',
    'https://educationrecruitmentboard.com/',
    'https://educationrecruitmentboard.com/',
    'assets/cat-teaching.jpg',
    true
  ),
  (
    'Staff Nurse & Medical Officer Vacancies',
    'Baba Farid University of Health Sciences (BFUHS)',
    'Health',
    'Faridkot / Govt Hospitals, Punjab',
    250,
    'B.Sc Nursing / GNM / MBBS with PNRC Registration',
    'Rs. 29,200 - 53,100 / month',
    '18 to 37 years',
    'Gen: Rs. 1,770 | SC: Rs. 885 (including GST)',
    'BFUHS/NHM/2027/11',
    current_date - 10,
    current_date + 4,
    'Will be notified via official website',
    'Closing Soon',
    E'1. Written Recruitment Exam\n2. Clinical / Practical Verification\n3. Document Scrutiny',
    'Redirect to the official BFUHS portal through Apply Online, register candidate profile, upload nursing/medical registration certificate, and complete online fee payment.',
    'BFUHS invites applications on behalf of Health & Family Welfare Department Punjab for Staff Nurse, Lab Technician, and Medical Officer positions across district hospitals.',
    'https://bfuhs.ac.in/',
    'https://bfuhs.ac.in/',
    'https://bfuhs.ac.in/',
    'assets/cat-health.jpg',
    false
  ),
  (
    'SBI Junior Associate (Customer Support & Sales)',
    'State Bank of India',
    'Banking',
    'Punjab Circle & Pan India',
    1200,
    'Any Graduate from recognized University',
    'Rs. 24,050 - 64,480 + Allowances',
    '20 to 28 years',
    'Gen/OBC/EWS: Rs. 750 | SC/ST/PwBD: Nil',
    'CRPD/CR/2026-27/18',
    current_date - 2,
    current_date + 22,
    'Prelims & Mains (Official Schedule)',
    'Open',
    E'1. Preliminary Online Exam\n2. Main Online Exam\n3. Local Language Proficiency Test (Punjabi)',
    'Click Apply Online to open the official SBI Careers page. Complete online registration, upload photo/signature/thumb impression, and keep a printout of the e-receipt.',
    'Opportunity to join India’s largest public sector bank as a Junior Associate (Clerk) in the Punjab Circle. Proficiency in Punjabi reading, writing, and speaking is required.',
    'https://sbi.co.in/web/careers',
    'https://sbi.co.in/web/careers',
    'https://sbi.co.in/',
    'assets/cat-office.jpg',
    true
  ),
  (
    'Northern Railway Apprentice & Technician Posts',
    'Railway Recruitment Cell (RRC), Northern Railway',
    'Railways',
    'Ludhiana / Amritsar / Jalandhar / Chandigarh',
    890,
    '10th Pass + ITI in relevant trade',
    'Rs. 19,900 - 35,400 / month + Railway Allowances',
    '15 to 24 years (Apprentice) / 18 to 33 (Tech)',
    'Gen/OBC: Rs. 100 | SC/ST/Women/PwBD: Exempted',
    'RRC/NR/07/2027',
    current_date - 4,
    current_date + 40,
    'Merit / CBT as per official notification',
    'Open',
    E'1. Merit List / CBT Screening\n2. Document Verification\n3. Medical Fitness Exam',
    'Click Apply Online to visit the official RRC Northern Railway recruitment website, fill trade preferences and ITI marks accurately, and submit the form.',
    'Applications invited across Punjab workshops and divisions (Ludhiana, Amritsar, Firozpur, Jalandhar) for Apprentice and Technician trade openings.',
    'https://www.rrcnr.org/',
    'https://www.rrcnr.org/',
    'https://www.rrcnr.org/',
    'assets/cat-office.jpg',
    false
  )
) as seed(
  title, department, category, location, vacancies, qualification,
  salary, age_limit, application_fee, advertisement_no,
  posted_date, last_date, exam_date, status, selection_process,
  how_to_apply, description, apply_url, notification_url, official_website_url,
  image_url, is_featured
)
where not exists (select 1 from public.jobs);
