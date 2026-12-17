# Nexora

**Everything, connected.**

A Google-inspired productivity workspace built with Vite, Supabase and Lucide icons.

## Project files

- `index.html`, `app.js`, `style.css` — home dashboard and app launcher
- `drive.html`, `drive.js`, `drive.css` — Nexora Drive interface
- `editor.html`, `editor.js`, `editor.css` — Docs, Sheets, Slides and developer-file editors
- `signin.html`, `signin.js`, `account.css` — landscape account sign-in and registration
- `settings.html`, `settings.js`, `settings.css` — profile, password and appearance settings
- `auth.js`, `supabase.js` — Supabase email/password authentication client
- `supabase/schema.sql` — starter database tables and row-level security policies
- `.env.example` — names of the public Supabase environment variables (no real secrets)
- `package.json`, `vite.config.js`, `vercel.json` — build and deployment configuration

## Local development

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` using your Supabase project URL and publishable/anon key.
4. Run `npm install` then `npm run dev`.

## Supabase setup

1. In Supabase, open **SQL Editor**, paste and run `supabase/schema.sql`.
2. In **Storage**, create a private bucket named `nexora-files`.
3. In **Authentication → URL Configuration**, set the Site URL to your deployed Nexora URL and add your local and production URLs to Redirect URLs.
4. In Vercel → Project → Settings → Environment Variables, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
5. Redeploy after setting the variables.

Use only the Supabase publishable/anon key in the browser. Never put the `service_role` key in Vercel client variables or GitHub.

## Editors and account pages

- Docs supports rich text formatting and saves edits in browser local storage.
- Sheets supports an editable cell grid and saves cell values in browser local storage.
- Slides supports editable slide content, adding slides and slide navigation, saved in browser local storage.
- HTML, CSS and JavaScript files open in a basic code editor with a preview action.
- Drive file cards open the matching editor based on file type.
- The landscape sign-in page uses Supabase email/password authentication. Profile name and password settings use Supabase Auth.

Editor content is currently saved on the device, not yet synchronized to Supabase. Cloud document sync, advanced spreadsheet formulas, full presentation layout tools and a production-grade code editor are future work.

## What works at this milestone

- Consistent Lucide icon set across the home page and Drive.
- Email/password account creation, sign-in, sign-out and password reset are wired to Supabase Auth once environment variables are configured.
- Database schema for profiles, Drive folders and Drive file metadata, with row-level security.
- Private Storage bucket policy template scoped to each authenticated user's folder.

## What is not connected yet

Drive's existing folder/file interface still uses browser localStorage. It does not yet upload file contents or sync folder/file records to the Supabase tables. The SQL schema is a backend foundation, not proof that cloud Drive sync is already implemented. Mail remains postponed.

## Vercel

A lightweight serverless health endpoint is available at `/api/health` after deployment. It confirms the Vercel function layer is responding; it does not expose secrets or replace Supabase.


Framework: **Vite** · Build command: `npm run build` · Output directory: `dist` · Install command: `npm install`.
