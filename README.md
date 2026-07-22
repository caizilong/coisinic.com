# Coisinic personal site

The static personal website for [coisinic.com](https://coisinic.com), built with Astro and deployed with Cloudflare Workers Static Assets.

## Development

```bash
nvm use
pnpm install --frozen-lockfile
pnpm dev
```

## Verification

```bash
pnpm check
pnpm deploy:dry-run
```

## Deployment

Local interactive deployments use Wrangler login:

```bash
pnpm exec wrangler login
pnpm deploy
```

The configuration publishes the site to the production domain and keeps a Workers fallback URL:

```text
https://coisinic.com
https://coisinic-personal-site.coisinic243.workers.dev
```

GitHub Actions deployments require repository or production-environment secrets named `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Local deployment and rollback procedures are documented in the workspace-level `deploy.md`.
