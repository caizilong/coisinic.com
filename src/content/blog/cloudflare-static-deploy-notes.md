---
title: "Cloudflare 静态站点部署备忘录"
description: "记录 Astro 静态站点部署到 Workers、验证产物与快速回滚时最常用的命令。"
date: "2026-07-12"
updated: "2026-07-22"
category: "工程实践"
tags:
  - Cloudflare
  - 部署
  - Astro
readingTime: "5 分钟"
accent: yellow
---

这是一份偏操作型的备忘录，记录本站使用 Cloudflare Workers Static Assets 时的部署路径。重点是每次发布都能验证，也能在出现问题时快速回到上一个版本。

## 构建前检查

先确认依赖和 Node.js 版本与项目约定一致，再执行完整检查：

```bash
pnpm install --frozen-lockfile
pnpm check
```

`pnpm check` 同时执行 Astro 类型检查与正式构建。不要只以开发服务器能够打开作为发布依据。

## 检查部署产物

正式发布前使用 Wrangler 的 dry run。它会验证配置、统计静态资源，但不会改变线上版本。

```bash
pnpm deploy:dry-run
```

特别关注三件事：

- `dist` 中是否包含博客文章和 404 页面；
- 自定义域名路由是否仍指向预期 Worker；
- 是否意外引入了体积很大的资源。

## 正式部署

本地已经完成 Wrangler 登录时，可以执行：

```bash
pnpm deploy
```

项目也配置了 GitHub Actions。主分支通过检查后会自动发布，这让代码版本和线上版本保持对应。

## 部署后的快速验证

发布完成不代表流程结束。至少检查：

1. 首页与博客列表返回 `200`；
2. 任意一篇文章可以直接访问和刷新；
3. 不存在的路径展示自定义 `404`；
4. `/sitemap.xml` 和 `/rss.xml` 内容已包含最新文章；
5. 手机宽度下导航、代码块和正文不会溢出。

## 回滚思路

如果新版本出现严重问题，优先恢复上一份已知正常的构建，而不是在线上临时修改。Cloudflare 会保留 Worker 版本，也可以从 Git 历史重新部署上一个提交。

回滚之后再复现问题、补测试、重新发布。把“恢复服务”和“定位原因”拆开，通常能减少压力下的误操作。
