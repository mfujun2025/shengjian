# 生煎资料包 · 销售页

基于 **Astro** 的静态销售页，部署于 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 产出 dist/
```

## 上线前必改（搜索 TODO / 占位符）

- `src/pages/index.astro` 顶部常量：
  - `NETDISK_URL`：百度网盘真实链接
  - `NETDISK_CODE`：提取码
  - `CONTACT_WECHAT` / `CONTACT_TEL`：客服联系方式
  - `SOLD_COUNT`：已售份数
- 资料目录预览为节选示例，以实际交付网盘为准。

## 部署

推送到 `main` 分支即触发 `.github/workflows/deploy.yml`，
构建产物自动发布到 GitHub Pages（需在仓库 Settings → Pages 中启用 Source: GitHub Actions）。

## 如何新增一篇文章

在 `src/content/articles/` 下新建一个 `.md` 文件，例如 `mingcai-guide.md`：

```markdown
---
title: 文章标题
date: 2026-12-09       # YYYY-MM-DD
tag: 配方              # 可选：配方 / 工艺 / 开店 / 经营
desc: 列表页一句话摘要（30 字内）
pinned: false          # 可选：true 则置顶
---

正文支持标准 Markdown（标题、列表、表格、代码块、引用）。
```

提交推送 `main` 分支即自动上线：首页「最新文章」、文章列表页 `/articles/`、详情页 `/articles/<文件名>/` 同步更新。

> 也可直接对 WorkBuddy 说「发一篇生煎文章：xxx」，由助手代写并推送。
