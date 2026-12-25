# Skrionix AI marketing site

Next.js app for the Skrionix AI marketing site, product pages, blog, and documentation.

## Run locally

1. Install Node.js and npm.
2. Install packages with `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL connection string.
4. Create the app's database tables with `npm run db:push`.
5. Start the site with `npm run dev` and open `http://localhost:3000`.

## Deploy from GitHub

The project includes an OpenNext adapter configuration for Cloudflare Workers. Use Workers Builds to deploy from GitHub. This also avoids the limitations of building OpenNext directly on Windows.

1. Run `npm install` in the project folder. Create a Neon PostgreSQL project, copy its connection string into a local `.env` as `DATABASE_URL`, then run `npm run db:push` once to create the tables.
2. In Cloudflare, open Hyperdrive and create a configuration using your Neon connection string. Choose the direct connection in Neon by turning off connection pooling. Copy the Hyperdrive configuration ID.
3. Replace `REPLACE_WITH_HYPERDRIVE_ID` in `wrangler.jsonc` with that ID. Keep the database password out of the file.
4. Push the source and configuration, including `package-lock.json`, to GitHub. In Cloudflare Workers & Pages, connect the repository. Name the Worker `skrionix-marketing-site` to match `wrangler.jsonc`.
5. Set the build command to `npm run cf:build` and the deploy command to `npx opennextjs-cloudflare deploy`. Deploy and open the provided `workers.dev` URL. Check `/api/health` for `{"ok":true}`.
6. Add `skrionix.in` as a Cloudflare domain on the Free plan. Review imported DNS records, especially email records, before changing nameservers at your registrar. Once the domain is active, open the Worker under Settings, Domains & Routes, and add `skrionix.in` as a Custom Domain.

Workers Free has request and CPU limits. The adapter and database integration have not been verified in a deployed Worker. The original image and icon files listed below are still needed for the complete design.

For a local deployment from Linux or WSL, you can also run `npx wrangler login` and `npm run cf:deploy`.

The newsletter, docs feedback, and health API routes use PostgreSQL through the `HYPERDRIVE` binding on Cloudflare. GitHub Pages cannot run these server routes.

## Required environment variable

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Local PostgreSQL connection string for database setup and local development. Cloudflare uses the `HYPERDRIVE` binding. |

Keep `.env` and database credentials out of GitHub. Enter the connection string in the Cloudflare Hyperdrive dashboard.

## Files needed in GitHub

Commit the project root: `src/`, `package.json`, `package-lock.json`, `next.config.ts`, `open-next.config.ts`, `wrangler.jsonc`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `drizzle.config.ts`, `.env.example`, `.gitignore`, and this README. Add the `public/` directory with the site's real images and icons before deploying.

The source currently references these public assets, but this workspace does not contain them:

- `public/images/about-studio.png`
- `public/images/enterprise-infra.png`
- `public/images/hero-waveform.png`
- `public/images/skrionix-logo.png`
- `public/images/skrionix-logo-dark.png`
- `public/favicon.ico`, `public/icon-16.png`, `public/icon-32.png`, `public/icon-192.png`, `public/icon-512.png`, and `public/apple-touch-icon.png`

Without those files, the app can deploy but those images and site icons will return 404. Add the original assets in those paths before publishing.

Do not commit `.env`, `node_modules/`, `.next/`, or generated build output.

## Useful commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run db:push
```
