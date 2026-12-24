# Skrionix AI marketing site

Next.js app for the Skrionix AI marketing site, product pages, blog, and documentation.

## Run locally

1. Install Node.js and npm.
2. Install packages with `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL connection string.
4. Create the app's database tables with `npm run db:push`.
5. Start the site with `npm run dev` and open `http://localhost:3000`.

## Deploy from GitHub

Push the project root to a GitHub repository, then import that repository in Vercel. Vercel detects Next.js and deploys each push. Add `DATABASE_URL` in the Vercel project's environment variable settings, then run `npm run db:push` once with that database URL to create the newsletter and documentation feedback tables.

This project uses Next.js API routes backed by PostgreSQL. GitHub Pages only serves static files, so it cannot run the newsletter, docs feedback, or health API routes. Use a server host such as Vercel for this app as it is currently written.

## Required environment variable

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string for `/api/newsletter`, `/api/docs/feedback`, and `/api/health`. |

Keep `.env` and production credentials out of GitHub. Set production values in the hosting provider's environment settings.

## Files needed in GitHub

Commit the project root: `src/`, `package.json`, `package-lock.json` (create it with `npm install` if it is not present), `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `drizzle.config.ts`, `.env.example`, `.gitignore`, and this README. Add the `public/` directory with the site's real images and icons before deploying.

The source currently references these public assets, but this workspace does not contain them:

- `public/images/about-studio.png`
- `public/images/enterprise-infra.png`
- `public/images/hero-waveform.png`
- `public/images/skrionix-logo.png`
- `public/images/skrionix-logo-dark.png`
- `public/favicon.ico`, `public/icon-16.png`, `public/icon-32.png`, `public/icon-192.png`, `public/icon-512.png`, and `public/apple-touch-icon.png`

Without those files, the app can deploy but those images and site icons will return 404. Add the original assets in those paths before publishing.

Do not commit `.env`, `node_modules/`, `.next/`, or generated build output. The nested `complete-skrionix-website-redesign-3/` folder contains stale generated export files and duplicate configs, so it is excluded by `.gitignore`.

## Useful commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run db:push
```
