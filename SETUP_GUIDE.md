# Jobs and Career-Punjab — Supabase Setup & Admin Guide

Your website is completely built with:
- **`index.html`** — Modern public job portal (photorealistic hero banner, category photo cards, live search/filters, Card & Table views, Featured & Deadlines, live announcement ticker)
- **`job.html`** — Full dynamic job details page (official PDF link, direct Apply Online redirect, Save/Bookmark, Print & Share)
- **`login.html`** — Supabase Auth login & registration collecting **all user details** (name, email, phone, district, state, qualification, DOB, preferred categories) stored in Supabase `profiles`
- **`profile.html`** — User account dashboard (edit profile details, view saved jobs, view applied/redirect history)
- **`portal-mgmt-9x7k.html`** — **Secret Admin Control Panel** (unlisted, no links anywhere on the public site, protected by Supabase Auth + `role = 'admin'` + Row Level Security)
- **`supabase-schema.sql`** — Complete database tables, triggers, RLS security policies, and sample jobs

---

## Status: Supabase Connected Automatically!
- **Project Ref:** `qxiajpydhsvkhnkvwqwm`
- **Project URL:** `https://qxiajpydhsvkhnkvwqwm.supabase.co`
- **Configured in:** [`js/config.js`](js/config.js) (using the modern publishable key — safe for frontend code because RLS is enabled on all tables)
- **Tables Created & Seeded:** `public.profiles`, `public.jobs` (6 starter jobs), `public.saved_jobs`, `public.applications`, `public.site_settings`

## Final Step: Create Your Admin Account
1. Open `login.html` → **Create Account** and register your own email & strong password.
2. Put that same email inside `ADMIN_EMAIL` in [`js/config.js`](js/config.js) if you want to type `admin` as the username on `login.html`.
3. Run this single command in the Supabase SQL Editor (or ask me here with your email and I'll run it for you!):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
4. Sign in on `login.html` (or directly at `portal-mgmt-9x7k.html`) to manage all jobs, official Apply Online links, registered users, and live site settings!

---

## Manual Reference (if moving to a new Supabase project later)
1. Go to https://supabase.com and sign in.
2. Click **New Project**, choose a name (e.g. `jobs-career-punjab`), set a strong database password, and click **Create new project**.

## Step 2: Run the Database Schema
1. In your Supabase dashboard, open **SQL Editor** → **New query**.
2. Open [`supabase-schema.sql`](supabase-schema.sql), copy **everything**, paste it into the SQL Editor, and click **Run**.
3. This creates `profiles`, `jobs`, `saved_jobs`, `applications`, and `site_settings` with full Row Level Security (RLS) plus 6 starter Punjab/India jobs.

## Step 3: Connect Your Website to Supabase
1. In Supabase, go to **Project Settings** → **API** (or **Data API** / **API Keys**).
2. Copy your **Project URL** and **anon / public key** (never use the `service_role` key!).
3. Open [`js/config.js`](js/config.js) and replace:
   ```js
   SUPABASE_URL: "https://YOUR_PROJECT_ID.supabase.co",
   SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_KEY",
   ADMIN_EMAIL: "you@example.com", // optional: lets you type "admin" on login.html
   ```

## How Login-First & Secret Admin Access Work
- Visiting `index.html` (or `job.html`) while logged out automatically redirects to **`login.html`** first. After signing in or registering, users land on `index.html`.
- **Local Preview Mode (before adding Supabase keys):**
  - Sign in or register any candidate account on `login.html` to enter `index.html`.
  - Sign in with username **`admin`** and password **`admin`** to open the secret admin console (`portal-mgmt-9x7k.html`). All add/edit/delete job changes and settings save locally in your browser and appear live on `index.html`.
- **Live Supabase Mode (after adding Supabase keys):**
  - Hardcoded `admin`/`admin` preview login is automatically disabled for real security.
  - Register your admin account, promote it with the SQL command below, and sign in with your real Supabase admin email & strong password (or type `admin` if `ADMIN_EMAIL` is set in `js/config.js`). You are routed straight to `portal-mgmt-9x7k.html`!

## Step 4: Make Yourself the Admin
1. Open `login.html` on your site and register your own account using your email & password.
   *(Tip: If email confirmation is turned on in Supabase → Authentication → Providers → Email, check your inbox to confirm first, or temporarily turn off "Confirm email" during setup.)*
2. Back in Supabase **SQL Editor**, run this single line (replace with your exact email):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```

## Step 5: Open Your Secret Admin Panel
Open **`portal-mgmt-9x7k.html`** directly in your browser (bookmark it privately — there are zero public links to it anywhere on your website!).
- You can **rename** `portal-mgmt-9x7k.html` to any secret name you want (for example `my-hidden-panel-8492.html`)!
- Sign in with your admin email & password.
- From the dashboard you can:
  - **Add / Edit / Delete jobs** with every detail including the exact **Official Apply Online Link** (when customers click Apply, they redirect straight to that official URL)
  - Toggle **Open / Closing Soon / Closed** and **Featured** in one click
  - Choose from the built-in photorealistic category image presets or paste any image URL
  - View **all registered users' details** and export them to CSV
  - See **Apply Redirect Logs**
  - Edit the homepage **Announcement Ticker**, support email/phone, and Telegram/YouTube/WhatsApp links live
