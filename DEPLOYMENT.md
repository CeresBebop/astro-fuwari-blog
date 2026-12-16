# 部署说明

本站是纯静态站点。构建命令会依次执行：

1. `astro build`：生成页面、RSS、站点地图与静态资源
2. `pagefind --site dist`：扫描 `dist` 生成全文搜索索引
3. 最终产物位于 `dist/`

站点地址与子路径通过两个环境变量控制（见 `astro.config.mjs`）：

| 变量 | 示例 | 说明 |
| --- | --- | --- |
| `SITE_URL` | `https://username.github.io` | 站点源地址，不要带结尾斜杠 |
| `BASE_PATH` | `/repo-name` | 子路径；根站点留空或填 `/` |

> 本仓库的 `package.json` 带有 `preinstall: only-allow pnpm`，请使用 pnpm 安装依赖，不要直接运行 `npm install`。

---

## 1. GitHub Pages（已内置工作流）

工作流文件：`.github/workflows/deploy.yml`

### 步骤

1. 把仓库推送到 GitHub 的 `main` 分支。
2. 打开仓库 **Settings → Pages**。
3. **Build and deployment → Source** 选择 **GitHub Actions**。
4. 推送后等待 `Deploy to GitHub Pages` 工作流完成。

工作流会：

- 使用 `actions/configure-pages@v5` 自动读取 `origin` 与 `base_path`
- 设置 `SITE_URL` 与 `BASE_PATH`
- 执行 `pnpm install --frozen-lockfile` 与 `pnpm build`
- 校验 `dist/pagefind/pagefind.js`、`dist/rss.xml`、`dist/sitemap-index.xml` 是否存在
- 上传 `dist` 并部署

### 两种仓库类型

- **用户/组织站点**（仓库名 `username.github.io`）：`base_path` 为 `/`，构建时会被规范化为空字符串，链接直接是根路径。
- **项目站点**（仓库名任意，如 `my-portfolio`）：`base_path` 为 `/my-portfolio`，工作流会自动传入，站内链接、图片与 Pagefind 结果都会带该前缀。

### 本地模拟项目站点构建

```bash
# macOS / Linux
BASE_PATH=/my-portfolio SITE_URL=https://username.github.io pnpm build

# Windows PowerShell
$env:BASE_PATH='/my-portfolio'
$env:SITE_URL='https://username.github.io'
pnpm build
```

构建后执行 `pnpm preview`，检查首页、`/my-portfolio/projects/`、`/my-portfolio/notes/`、`/my-portfolio/gallery/` 与搜索是否正常。

---

## 2. Cloudflare Pages

1. 在 Cloudflare Dashboard 创建 Pages 项目并连接 Git 仓库。
2. Framework preset 选择 **Astro**。
3. Build command 填：

   ```bash
   corepack enable && pnpm install --frozen-lockfile && pnpm build
   ```

4. Build output directory 填 `dist`。
5. Node.js 版本选择 **22**（或通过环境变量 `NODE_VERSION=22`）。
6. 环境变量：

   | 变量 | 值 |
   | --- | --- |
   | `SITE_URL` | `https://<your-project>.pages.dev` |
   | `BASE_PATH` | 留空（根路径部署） |
   | `PUBLIC_SHOW_DRAFTS` | `false` |

7. 保存并部署。

> 如果使用自定义域名，把 `SITE_URL` 改成自定义域名。Cloudflare Pages 的预览部署会生成不同的 `*.pages.dev` 子域；如果 RSS 或 sitemap 需要固定域名，建议只在生产分支设置正式 `SITE_URL`。

---

## 3. Vercel

1. 在 Vercel 导入 Git 仓库。
2. Framework Preset 选择 **Astro**。
3. Build Command 填 `pnpm build`。
4. Output Directory 填 `dist`。
5. Install Command 填 `pnpm install --frozen-lockfile`。
6. Node.js Version 选择 **22.x**。
7. 环境变量：

   | 变量 | 值 |
   | --- | --- |
   | `SITE_URL` | `https://<your-project>.vercel.app` |
   | `BASE_PATH` | 留空（根路径部署） |
   | `PUBLIC_SHOW_DRAFTS` | `false` |

8. 部署。

Vercel 会读取 `packageManager` 字段与 `pnpm-lock.yaml` 自动使用 pnpm；如果项目设置里被改成了 npm，请改回 pnpm，否则 `only-allow pnpm` 会让安装失败。

---

## 4. 构建产物自检

```bash
pnpm build
```

确认以下文件/目录存在：

- `dist/index.html`
- `dist/projects/index.html`
- `dist/notes/index.html`
- `dist/gallery/index.html`
- `dist/rss.xml`
- `dist/sitemap-index.xml`
- `dist/pagefind/pagefind.js`

然后：

```bash
pnpm preview
```

在预览地址验证：

- 顶栏四个频道可正常切换，移动端不换行
- 首页精选作品、最新笔记、画廊预览正常
- 作品技术栈筛选、笔记标签/分类筛选正常
- 画廊瀑布流与灯箱（上一张/下一张、方向键、ESC、滚动锁定）正常
- 搜索“Swup”“Content Collections”能返回真实结果

> `pnpm dev` 下 Pagefind 使用模拟结果；真实搜索必须在 `pnpm build && pnpm preview` 下验证。
