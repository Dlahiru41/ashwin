# SJ Exotic Rentals: website

A static, single-page marketing site built with React, TypeScript, Vite and Tailwind CSS.

```
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production files in /dist
```

## Deploying to Vercel

1. In Vercel, **Add New → Project** and import the `Dlahiru41/ashwin` GitHub repository.
2. Leave the detected settings as they are (Framework: Vite, Build: `npm run build`, Output: `dist`).
   These are also pinned in `vercel.json`.
3. Click **Deploy**. Every push to `main` redeploys automatically.

Social-share previews (og:image, canonical URL) use the project's Vercel production domain automatically.
When you add a custom domain, set an environment variable `SITE_URL` (e.g. `https://sjexoticrentals.lk`)
in Vercel → Settings → Environment Variables, then redeploy.

## Updating content

| What | Where |
|---|---|
| WhatsApp, phone, email, location, social links, rental terms | `src/config/site.ts` |
| Hero photograph | Put it in `public/images/` and set `heroImage` in `src/config/site.ts` |
| Vehicles, specs and rates (daily / weekly / monthly, LKR) | `src/config/vehicles.ts` |
| Vehicle photos | `public/images/fleet/` (landscape, ~1600×1000, WebP or JPG) |
| Brand colours and fonts | `@theme` block in `src/index.css` |

Anything not supplied is shown as a labelled placeholder. Missing rates display "Contact us for rates".
Once a WhatsApp number is set, every Enquire button opens WhatsApp with a pre-filled message, and a
floating WhatsApp button appears on phones.

Original logo files are kept in `brand/` (the mark, and the lockup reference showing how it is presented).
