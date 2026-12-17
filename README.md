# Nexora

**Everything, connected.**

A Google-inspired productivity workspace, built as a multi-page Vite application.

## Project files

- `index.html` — Nexora home page
- `app.js` / `style.css` — home page behaviour and styling
- `drive.html` — Nexora Drive page
- `drive.js` / `drive.css` — Drive behaviour and styling
- `package.json` — project metadata and npm scripts
- `vite.config.js` — multi-page production build configuration
- `vercel.json` — Vercel build/output settings

## Run locally

1. Install Node.js.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Deploy to Vercel

Import this repository and use:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The included `vercel.json` declares the build command and output directory. Vercel will install dependencies and build both pages.

## Planned apps

Drive, Docs, Sheets, Forms, Videos, Photos, Slides, Calendar, Meet, Notes and Nexora AI. Mail is intentionally postponed.

## Current limitations

Drive currently stores its folder and file index in the current browser using localStorage. Upload selection currently records file metadata in that browser; it does not upload file contents to cloud storage. Authentication, shared files and cross-device sync are not connected yet. Supabase will be added for secure accounts, database records and persistent file storage. Never commit private credentials or a Supabase service-role key.
