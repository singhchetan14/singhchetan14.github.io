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

Cloudflare Pages: build command `npm run build`, output directory `dist`. Set the environment variable `SITE_URL` once the domain is confirmed; canonical and social-sharing tags depend on it.

Pushing to `main` also runs the GitHub Pages workflow in `.github/workflows/deploy.yml`.
