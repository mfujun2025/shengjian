import { defineCollection, z } from 'astro:content';

// 文章集合：新增文章 = 在 src/content/articles/ 下新建一个 .md 文件
const articles = defineCollection({
  type: 'markdown',
  schema: z.object({
    title: z.string(),          // 文章标题
    date: z.string(),           // 发布日期 YYYY-MM-DD
    tag: z.string().optional(), // 分类标签，如：配方 / 开店 / 经营
    desc: z.string().optional(), // 列表页摘要（30 字内）
    pinned: z.boolean().optional().default(false), // 是否置顶
  }),
});

export const collections = { articles };
