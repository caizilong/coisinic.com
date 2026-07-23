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

## Writing a note

Blog posts live in `src/content/blog` as Markdown files. Copy an existing post, rename the file to the URL slug you want, and update its frontmatter:

```yaml
---
title: "文章标题"
description: "一句话摘要"
date: "2026-07-23"
category: "Web 开发"
tags:
  - Astro
  - 前端
readingTime: "6 分钟"
featured: false
accent: orange
---
```

`accent` accepts `orange`, `green`, or `yellow`. The blog index, article route, RSS feed, and sitemap are generated automatically during the build.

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
