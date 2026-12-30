# Jobs and Career-Punjab

A professional government, banking, railway, teaching, health, and private job portal powered by **HTML/CSS/JS** and **Supabase** (Auth + PostgreSQL + Row Level Security).

No build step or Node.js installation is required — this site deploys directly as a static website.

## Project Structure

- `index.html` — Main public job portal (opens directly for visitors — hero banner, categories, search/filters, Card & Table views)
- `job.html` — Dynamic job details page with direct official Apply Online redirects & bookmarks
- `login.html` — Optional candidate login, simple registration & password reset
- `profile.html` — Logged-in user account dashboard (saved profile details, bookmarks & apply history)
- `style.css` — Responsive design system
- `js/config.js` — Supabase project URL, publishable key & category catalog
- `js/supabase-client.js` — Shared Supabase client, auth helpers & UI utilities
- `assets/` — Hero banner & category photography
- `supabase-schema.sql` — Database tables, triggers, RLS policies & sample seed jobs
- `vercel.json`, `netlify.toml`, `_headers`, `robots.txt`, `404.html`, `.nojekyll` — Production deployment configs

## Quick Deploy Options

### 1. Vercel (Recommended — 1 minute)
1. Go to https://vercel.com/new and import your GitHub repository.
2. Keep **Framework Preset** as **Other**, **Build Command** empty, and **Output Directory** as `./`.
3. Click **Deploy**. `vercel.json` automatically configures security & caching headers.

### 2. Netlify
1. Go to https://app.netlify.com/start and connect your GitHub repository.
2. `netlify.toml` automatically sets `publish = "."` with no build command.
3. Click **Deploy site**.

### 3. Cloudflare Pages
1. Go to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Leave **Build command** empty and set **Build output directory** to `/`.
3. Click **Save and Deploy**. `_headers` is applied automatically.

### 4. GitHub Pages
1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch** → branch **`main`** → folder **`/ (root)`** → **Save**.
3. `.nojekyll` ensures all static assets serve directly.

## Post-Deploy Checklist (Supabase)
After deploying, add your **live domain URL** (for example `https://your-site.vercel.app`) to Supabase:
- **Authentication → URL Configuration → Site URL**
- **Authentication → URL Configuration → Redirect URLs** (add `https://your-site.vercel.app/**`)

This ensures password resets and email confirmations redirect users back to your live site instead of `localhost`.

## Updating the Live Site
Whenever you make changes locally:
```bash
git add .
git commit -m "Update site"
git push
```
Vercel, Netlify, Cloudflare Pages, and GitHub Pages will automatically redeploy within seconds.
