# AGENTS.md — Fuwari 四合一静态博客日常内容与工程协作规范

## 1. 项目概览与架构约定

- **基础主题与技术栈**：基于 **Fuwari** (`saicaca/fuwari`) 定制的个人作品集静态博客，使用 Astro、TypeScript、Tailwind CSS、MDX、Pagefind 与 Swup 无刷新页面过渡。
- **核心频道与内容集合 (`src/content/`)**：
  - `projects` (`src/content/projects/`)：编程作品集。轻量项目可含 MDX 演示；重型 Next.js / 全栈应用仅在主站录入卡片、技术栈与外部 `demoUrl` 跳转链接。
  - `notes` (`src/content/notes/`)：技术笔记与专栏文章。支持代码块复制/行号、KaTeX 数学公式、文章目录 TOC 与 Pagefind 全文检索。
  - `gallery` (`src/content/gallery/`)：视觉画廊。支持本地图片与外部图床 HTTPS 直链双模式，配合响应式瀑布流与灯箱预览。
  - `spec` (`src/content/spec/`)：About 等单页说明内容，不属于日常录入范围。
- **视觉与交互约束**：沿用 Fuwari 原生配置体系、动态主题色调节、亮暗色切换与卡片视觉语言，不另起冲突配置或引入破坏整体风格的庞大 UI 库。
- **全局交互位置**：画廊灯箱、项目/笔记筛选等跨页面脚本集中在 `src/components/GlobalInteractions.astro`，由 `src/layouts/Layout.astro` 放在 Swup 容器之外加载。新增交互时优先复用事件委托，避免在会被 Swup 替换的页面里写一次性 `<script>`。

---

## 2. 日常内容录入规范（AI 必须严格遵守）

### 通用规则

1. **文件命名**：统一使用小写英文短横线命名法（`kebab-case`），例如 `2026-12-fuwari-swup-notes.mdx` 或 `realtime-collab-canvas.mdx`。
2. **日期格式**：统一使用 ISO 日期格式 `YYYY-MM-DD`。
3. **草稿保护**：未完成或用户明确要求先存草稿的内容，必须设置 `draft: true`；正式发布设为 `draft: false`。生产构建、首页预览与 RSS 默认过滤掉 `draft: true` 条目；本地开发可见，或用 `PUBLIC_SHOW_DRAFTS=true` 构建预览。
4. **子路径与 Swup 兼容**：站内链接与静态资源引用必须使用 `@utils/url-utils` 的 `url()` 或对应 `get*Url()` 辅助函数（基于 `import.meta.env.BASE_URL`），避免配置 GitHub Pages 子路径（`base: '/repo-name'`）时出现 404。涉及客户端交互时需考虑 Swup 页面切换后的事件绑定与灯箱/滚动锁定状态重置。
5. **内容安全**：MDX 正文中的 `<` 等字符如非 JSX 标签，请放进代码块或使用 `&lt;` 转义；代码块必须标注语言。

### A. 录入编程作品 (`src/content/projects/*.mdx`)

当用户提供项目介绍、代码仓库或在线 Demo 链接时，按以下 Frontmatter 模板生成：

```yaml
---
title: "项目名称"
summary: "一句话清晰说明项目解决的问题与核心亮点（控制在 80 字以内）"
date: 2026-12-15
tags: ["Next.js", "TypeScript", "Tailwind CSS"]
featured: true # 是否置顶展示在首页精选作品区（首页建议保持 3~4 个）
draft: false
cover: "../../assets/projects/cover.png" # 可选；本地封面放 src/assets/projects/
repoUrl: "https://github.com/username/repo" # 可选
demoUrl: "https://demo.example.com" # 可选；重型独立应用填外部部署直链
---
```

- **正文结构建议**：项目定位与痛点 → 技术选型与架构（含独立部署说明） → 核心实现亮点 → 后续迭代计划。
- **轻量交互**：可在 MDX 中嵌入原生 `<details>` / `<summary>` 或简单 HTML 片段；需要客户端状态时优先做成独立组件并注意 Swup 生命周期。
- **封面体积**：单张建议小于 1MB；没有封面时会自动使用渐变占位图。

### B. 撰写与排版技术笔记 (`src/content/notes/*.mdx`)

当用户提供零散笔记、对话记录或技术总结并要求整理成文章时，按以下 Frontmatter 模板生成：

```yaml
---
title: "文章标题"
summary: "提炼核心结论与适用场景的摘要（用于列表卡片与 SEO）"
date: 2026-12-15
category: "前端工程" # 如：前端工程 / 架构设计 / 性能与构建 / 工具链
tags: ["Astro", "Fuwari"]
draft: false
# readingTime: 5 # 可选；默认不填，由构建工具按正文中英文字数自动估算
---
```

- **排版规范**：
  - 使用清晰的二级（`##`）、三级（`###`）标题层级，便于目录生成与阅读跳转。
  - 所有代码块必须标注语言类型（如 `ts`、`bash`、`yaml`、`astro`、`rust`）。
  - 行内公式使用 `$...$`，独立公式块使用 `$$...$$`，保证 KaTeX 正常渲染。
- **搜索正文**：笔记详情页的 `<article data-pagefind-body>` 已由模板处理，内容文件本身不需要再加标记。

### C. 添加画廊作品 (`src/content/gallery/*.md`)

当用户提供摄影作品、UI 设计稿或插画信息时，按以下 Frontmatter 模板生成：

```yaml
---
title: "作品标题"
description: "简短的创作背景、构图思路或设计说明"
date: 2026-12-15
category: "摄影" # 如：摄影 / UI 设计 / 插画 / 3D 渲染
image: "../../assets/gallery/sample.jpg" # 本地图片放 src/assets/gallery/；大图集可填 https://... 图床直链
exif: "Sony A7C II · 35mm f/1.8 · ISO 100" # 可选；设计类作品可填工具栈如 "Figma · Blender"
draft: false
---
```

- **本地图片**：放到 `src/assets/gallery/`，从 `src/content/gallery/*.md` 引用时使用 `../../assets/gallery/文件名`。构建时会用 Astro `<Image>` 输出响应式 WebP 缩略图。
- **外部图片**：`image` 填 `https://...` 直链即可，不会经过 Astro 图片优化，也不会在构建时下载。请确认图床允许外链且长期稳定。
- **图片体积红线**：若存入本地 `src/assets/gallery/`，单张图片建议控制在 3MB 以内；超大图或大批量原图优先提醒用户上传至外部图床并填写 HTTPS 直链，避免撑爆 GitHub 仓库或拖慢构建。

---

## 3. 代码修改与发布前自检规则

1. **最小改动原则**：日常新增文章、作品或画廊条目时，只创建或修改对应的内容文件与图片资源，不随意改动 Fuwari 原生主题配置、全局布局或工作流脚本。
2. **变更后验证**：任何涉及 Schema、路由、组件、配置或工作流的修改完成后，必须执行：

```bash
npx astro check
npm run build
```

并确认：

- 构建日志出现 Pagefind 索引输出（`dist/pagefind/` 存在）
- `dist/sitemap-index.xml` 存在
- `dist/rss.xml` 存在，且包含 notes 与 projects 的条目
- 设置 `base` 时，`dist/pagefind/pagefind.js` 与页面内链接都能正确解析

3. **本地预览搜索**：`npm run dev` 下 Pagefind 使用模拟结果；验证真实全文检索必须执行 `npm run build && npm run preview`。
4. **不要提交**：`node_modules/`、`dist/`、`.astro/`、`.env` 等构建/本地文件（已在 `.gitignore` 中）。

---

## 4. 常用命令

```bash
# 安装依赖（package.json 的 preinstall 会强制使用 pnpm）
pnpm install

# 本地开发（可见 draft 内容；搜索为模拟结果）
npm run dev

# 类型检查
npx astro check

# 生产构建（astro build + pagefind 索引）
npm run build

# 预览生产构建（验证真实 Pagefind 搜索）
npm run preview

# 重新生成演示用头像、横幅、画廊与项目封面
node scripts/generate-demo-assets.mjs

# 带子路径构建（GitHub Pages 项目站点）
BASE_PATH=/repo-name SITE_URL=https://username.github.io npm run build
```

> Windows PowerShell 设置环境变量：`$env:BASE_PATH='/repo-name'; $env:SITE_URL='https://username.github.io'; npm run build`。
