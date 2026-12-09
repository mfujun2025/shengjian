// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/docs/configuration-reference/
export default defineConfig({
  site: 'https://mfujun2025.github.io/shengjian',
  // GitHub Pages 项目站点部署在子路径下，base 需与仓库名一致
  base: '/shengjian',
  build: {
    format: 'directory',
  },
});
