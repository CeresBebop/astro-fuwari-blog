# Fuwari Portfolio · 四合一静态博客

基于 [Fuwari](https://github.com/saicaca/fuwari) 定制的个人作品集站点：**个人主页、编程作品集、技术笔记、瀑布流画廊** 四个频道合一，保留 Fuwari 的双栏卡片流、动态主题色、亮暗切换、代码复制、KaTeX 公式与 Pagefind 搜索体验。

## 核心特性

- **Home**：个人名片首屏 + 精选作品 + 最新笔记 + 画廊预览
- **Projects**：技术栈标签筛选、MDX 详情页、外部 Demo / GitHub 直达
- **Notes**：专栏分类与标签筛选、TOC、KaTeX、代码高亮复制、Pagefind 全文检索
- **Gallery**：响应式瀑布流（桌面 3 列 / 平板 2 列 / 手机 1 列）、灯箱预览、EXIF 展示、本地图片与 HTTPS 图床双模式
- **Swup 安全交互**：灯箱、筛选等跨页面脚本放在布局层，使用事件委托，页面切换不失效
- **子路径兼容**：统一通过 `import.meta.env.BASE_URL` 生成链接，支持 GitHub Pages 项目站点
- **RSS 与站点地图**：`notes` 与 `projects` 均进入 RSS 与 sitemap

## 技术栈

Astro 5 · TypeScript · Tailwind CSS · MDX · Svelte · Swup · Pagefind · KaTeX · Expressive Code

## 快速开始

```bash
# 安装依赖（项目使用 pnpm）
corepack enable
pnpm install

# 本地开发（草稿可见；搜索为模拟结果）
pnpm dev

# 类型检查
pnpm check

# 生产构建（astro build + pagefind 索引）
pnpm build

# 预览生产构建（验证真实搜索）
pnpm preview
```

> 仓库的 `package.json` 带有 `preinstall: only-allow pnpm`，请使用 pnpm；没有 pnpm 时可执行 `npx --yes pnpm@9.14.4 install`。

## 目录结构

```text
src/
├─ config.ts                 # 站点、个人资料、导航、首页文案
├─ content/
│  ├─ config.ts              # notes / projects / gallery / spec Schema
│  ├─ projects/*.mdx         # 编程作品
│  ├─ notes/*.mdx            # 技术笔记
│  ├─ gallery/*.md           # 画廊作品
│  └─ spec/about.md          # About 页
├─ pages/
│  ├─ index.astro            # 首页
│  ├─ projects/              # 作品列表与详情
│  ├─ notes/                 # 笔记列表与详情
│  ├─ gallery/index.astro    # 瀑布流画廊
│  ├─ rss.xml.ts             # notes + projects RSS
│  ├─ robots.txt.ts
│  └─ about.astro
├─ components/
│  ├─ GlobalInteractions.astro  # 灯箱 + 筛选 + Swup 生命周期
│  ├─ ProjectCard.astro
│  ├─ NoteCard.astro / NoteListItem.astro
│  ├─ GalleryGrid.astro / GalleryImage.astro
│  └─ ...
├─ layouts/                  # Fuwari 布局
├─ utils/                    # url / content / gallery 工具
└─ assets/                   # 头像、横幅、项目封面、画廊图片
```

## 内容录入

日常内容规范、Frontmatter 模板与发布前自检见 [`AGENTS.md`](./AGENTS.md)。Cursor 用户可使用 `.cursor/rules/content-workflow.mdc`。

示例内容已包含：

- 4 个编程作品（`featured: true`）
- 3 篇技术笔记 + 1 篇草稿
- 7 个画廊条目（6 张本地图 + 1 个外部 HTTPS 直链示例）

重新生成演示图片：

```bash
node scripts/generate-demo-assets.mjs
```

## 部署

- **GitHub Pages**：工作流位于 `.github/workflows/deploy.yml`，推送到 `main` 后在仓库 Settings → Pages 选择 GitHub Actions 即可。
- **Cloudflare Pages / Vercel**：配置方式、环境变量与自检清单见 [`DEPLOYMENT.md`](./DEPLOYMENT.md)。

子路径构建示例：

```bash
BASE_PATH=/repo-name SITE_URL=https://username.github.io pnpm build
```

## 说明

- `pnpm dev` 下 Pagefind 没有索引，搜索返回模拟结果；真实检索请在 `pnpm build && pnpm preview` 下验证。
- 草稿（`draft: true`）在本地开发可见，生产构建默认过滤；可用 `PUBLIC_SHOW_DRAFTS=true` 临时开启预览构建。
- 示例项目中的 GitHub、Demo 链接为占位地址，发布前请替换为真实链接。
