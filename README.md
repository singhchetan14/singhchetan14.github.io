# Rotaract Club of Bharatpur: official website

Single-page static site. Astro, TypeScript, Tailwind CSS 4.

## Develop

Node.js 22.23.4 or newer.

    npm install
    npm run dev

`npm run build` type-checks and writes the site to `dist/`.

## Update content

| To change | Edit |
| --- | --- |
| Board members | `src/data/leadership.ts` |
| Phone, email, social links, WhatsApp | `contact` in `src/data/site.ts` |
| Meeting place, time or weeks | `meeting` in `src/data/site.ts` |
| Areas of work, projects | `src/data/activities.ts` |

**Add a portrait:** upload it to `public/images/leadership/`, then add `photo: '/images/leadership/file-name.jpg'` to that person in `leadership.ts`. Until then the site shows their initials.

**WhatsApp:** set `whatsapp` to a confirmed number such as `'97798XXXXXXXX'`. The buttons then appear by themselves.

The next meeting date and the calendar are worked out automatically from `meeting`.

## Deploy

Live at https://rotaractbharatpur.pages.dev (Cloudflare Pages project `rotaractbharatpur`).

Push or merge to `main` and the site updates by itself within a few minutes: GitHub Actions checks and builds it, stores the result on the `site` branch, and Cloudflare serves that branch through `cloudflare/_worker.js`. A failed check leaves the live site as it was.

The security headers live in `cloudflare/_worker.js`. `public/_headers` holds the same ones for hosting the `dist` folder directly on Cloudflare Pages. Keep both in step.

**Own domain:** add it under Custom domains in the Cloudflare Pages project, then change `SITE_URL` in `.github/workflows/deploy.yml`.

## Branches

`main` is what is live. Design options are kept on their own branches (`redesign`, `redesign-b` to `redesign-i`); `redesign-h` is the one that went live.
