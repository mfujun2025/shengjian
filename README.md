# 小李子生煎资料包 · 销售页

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
