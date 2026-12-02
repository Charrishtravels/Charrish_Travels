# Charrish Travels

Mobile-first travel portfolio site — Astro + Tailwind CSS, with Netlify Functions + Supabase powering the review moderation flow.

## Stack

- **Frontend:** Astro + Tailwind CSS
- **Tour content (states, countries, destinations):** code — `src/data/india` and `src/data/world`
- **Hosting:** Netlify
- **Reviews:** public submission form → Supabase (`pending`) → admin at `/admin/reviews` (Netlify Identity–gated) → approve/reject → published on `/testimonials`. `/admin` redirects straight to this page.

## Local development

```sh
npm install
npm run dev
```

Site runs at `http://localhost:4321`.

## One-time setup before deploying

1. **Netlify site:** connect this repo, enable **Identity** (Site settings → Identity), and invite yourself as the first Identity user — that account logs into `/admin/reviews`.
2. **Supabase project:** create one, then run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor — this creates the `reviews` table (with an optional `photo_url` column for reviewer-submitted photos) and a public `review-photos` storage bucket. If you already ran this file before photo uploads were added, just re-run it; the new statements are safe to re-run (`add column if not exists`, `on conflict do nothing`).
3. **Environment variables** (Netlify site settings → Environment variables, see [`.env.example`](.env.example)):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API in Supabase — keep this secret, it's only ever used server-side inside Netlify Functions)
4. Update the placeholder contact details and socials in [`src/consts.ts`](src/consts.ts).

## Commands

| Command           | Action                                      |
| :----------------- | :------------------------------------------ |
| `npm install`       | Install dependencies                        |
| `npm run dev`       | Start local dev server at `localhost:4321`  |
| `npm run build`     | Build production site to `./dist/`          |
| `npm run preview`   | Preview the production build locally        |
