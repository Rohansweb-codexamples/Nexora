# Nexora

**Everything, connected.**

Nexora is a Google-inspired productivity ecosystem with one connected home for its applications.

## Nexora Core

The first milestone is the central Nexora dashboard: a clean, colourful app launcher and workspace entry point.

### Planned applications
- Drive
- Docs
- Sheets
- Forms
- Videos
- Photos
- Slides
- Calendar
- Meet
- Notes
- Nexora AI

Mail is intentionally out of scope for the initial release.

## Technology
- **GitHub** — source control
- **Vercel** — hosting and deployments
- **Supabase** — authentication, PostgreSQL database and file storage

## Run locally
This first milestone is a static website. Open `index.html` in a browser, or deploy the repository to Vercel with the Framework Preset set to **Other** and no build command.

## Deployment
1. Import `Rohansweb-codexamples/Nexora` into Vercel.
2. Select the `main` branch.
3. Set Framework Preset to **Other**.
4. Leave Build Command and Output Directory empty/default for a static site.
5. Deploy.
6. Add `nexora.rohansweb.co.uk` in Vercel project Settings → Domains and follow the DNS instructions Vercel provides.

## Backend integration
Supabase will be connected in a later Core milestone. Never commit a Supabase service-role key or other private credentials. Browser-side apps may use only the Supabase project URL and publishable/anon key, protected by correctly configured Row Level Security policies.

## Current status
The Nexora Core dashboard is the first UI milestone. App cards currently show coming-soon messages; authentication, persistent files and app functionality are not yet connected.
