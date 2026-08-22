# Future Avenue Limited — website

Rebuilt marketing site for Future Avenue Limited (van & vehicle hire in Kent). Next.js 16 (App Router) + Tailwind CSS 4, statically generated, no backend/database.

## Pages

- `/` — Home
- `/new-inventory` — New vehicle categories
- `/pre-owned` — Pre-owned vehicles
- `/financing` — Vehicle finance
- `/contact` — Contact details, map, enquiry form

All copy and contact details live in `src/lib/site-data.ts` — edit that file to update the address, email, vehicle categories/brands, or "why choose us" points without touching the page layouts.

## Getting started locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # eslint
```

## Pushing to GitHub

This folder is not yet a GitHub repo. To publish it:

```bash
git init
git add .
git commit -m "Initial commit: rebuilt site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then in the Vercel dashboard, connect the project to that GitHub repo (Project → Settings → Git) so every push to `main` deploys automatically.

## Connecting the domain

The site is deployed on Vercel under a `*.vercel.app` URL for review. To point `futureavenueltd.co.uk` at it:

1. In the Vercel project, go to **Settings → Domains** and add `futureavenueltd.co.uk` and `www.futureavenueltd.co.uk`.
2. Update the DNS records at your domain registrar (wherever the domain is currently managed — check the Wix/current host account) to the values Vercel shows you (typically an `A` record for the apex domain and a `CNAME` for `www`).
3. DNS changes can take a few hours to propagate. Keep the old site live until the new domain is confirmed working.

## Content notes

- No real inventory, pricing, or finance rate data exists on the current live site — the categories and figures used here are illustrative and should be reviewed against real stock before launch.
- There's no phone number on the current live site. Consider adding one to `src/lib/site-data.ts` and the contact/header components.
- The `Facebook`/`Twitter`/`YouTube` links on the old site pointed at generic Wix demo accounts, not real profiles, so they've been left out. Add real social links in `Footer.tsx` if you have them.
