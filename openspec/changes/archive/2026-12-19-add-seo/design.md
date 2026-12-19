# Design: add-seo

## Context

审查现状（apply 前已完成的读码发现）：

| 检查项 | 现状 | 结论 |
|---|---|---|
| `<html lang>` | `en`（中文站点） | **修复** → `zh-CN` |
| `<title>` | `my-website` 项目代号 | **修复** → 「黄安恒 · 全栈工程师」 |
| `<meta name="description">` | 缺失 | **新增** |
| `<main>` landmark | `App.tsx` 顶层 fragment，无 main | **修复** → main 包裹 |
| `<h1>` 唯一性 | Hero 名字标题唯一 | ✓ 达标，记录 |
| 区块 `<h2>` | ProjectSection「我的项目」 | ✓ 达标，记录 |
| `<img>` alt | 全部非空（项目截图/未来照片） | ✓ 达标，记录 |
| 控件可访问名称 | ThemeToggle 有 `aria-label` | ✓ 达标，记录 |
| favicon 引用 | `/favicon.svg`（Vite base 重写） | apply 时核实文件存在性 |

## Goals / Non-Goals

- Goals：元信息三件套（title/description/lang）、语义化修复（main landmark）与达标项留档、robots.txt 发布
- Non-Goals：OG/Twitter 标签（用户确认不做）、sitemap、canonical、JSON-LD、任何可见 UI 变化

## Decisions

### D1 — 元信息文案（初稿，待确认）

- `<title>黄安恒 · 全栈工程师</title>`——中文间隔号分隔「姓名 · 身份」，搜索结果单行完整展示
- `<meta name="description" content="黄安恒的个人品牌站——全栈工程师，热爱技术，专注大语言模型。在这里了解我的项目作品与技术实践。">`（约 50 字，含身份与关键词）
- `lang="zh-CN"` 与文案同文件修改，一次性完成

### D2 — `<main>` 包裹：`App.tsx` fragment → `<main>`

`<Navbar />`（header/banner landmark）保持在 `<main>` 之外；Hero、ProjectSection、AboutSection、contact 占位全部置于 `<main>` 内。仅改包裹元素与缩进，不动子组件——已归档 spec 的行为不受影响。

### D3 — 语义化审查采用「清单驱动 + 达标留档」

审查清单五项（标题层级 / landmark / 图片 alt / 控件名称 / 语言声明）逐项核对：4 项修复、4 项达标。达标项写入 tasks 勾选记录，形成可追溯的审查留档，避免未来回归时重复审查。

### D4 — robots.txt：`public/robots.txt` 双记录全允许

```text
User-agent: Googlebot
Allow: /

User-agent: *
Allow: /
```

显式允许 Googlebot（用户明确要求）+ 全局允许（不阻碍其他搜索引擎）。零 `Disallow`（站点无隐私路径）。`public/` 是 Vite 约定的静态资产目录，构建自动复制进 `dist/` 根。

### D5 — GitHub Pages 路径生效说明（记录，不写代码）

项目站点 robots.txt 实际 URL 为 `https://huanganheng.github.io/my-website/robots.txt`。标准规定爬虫只读主机根 robots.txt，但 `huanganheng.github.io` 主域当前无 robots.txt（默认全允许），项目页可正常索引；本文件同时为未来绑定自定义域名（robots.txt 位于主机根）做好准备。

### D6 — favicon 引用核实

`/favicon.svg` 的绝对路径由 Vite base（`/my-website/`）在构建时自动重写。apply 阶段核实 `public/favicon.svg` 存在且 `dist/index.html` 引用路径正确——若文件缺失则补齐模板默认图标（修复项，不改 spec）。

## Risks / Trade-offs

- **[文案初稿]** title/description 为起草内容 → proposal 假设 1 记录，用户可直接改 index.html 单文件
- **[双记录冗余]** `User-agent: *` 已含 Googlebot，显式 Googlebot 记录属冗余 → 保留：满足"允许 google 爬虫"的显式意图，可读性优先
- **[主域 robots.txt 不归本项目]** `huanganheng.github.io/robots.txt` 属用户名仓库管理 → 超出本仓库范围，design 记录事实即可

## Migration Plan

三处静态修改（index.html、App.tsx 包裹、public/robots.txt）+ 一处核实（favicon），无组件逻辑改动，构建即生效。

## Open Questions

- title/description 初稿文案是否符合预期？（apply 前或验收后可直接改 index.html）
- 未来绑定自定义域名后，robots.txt 需迁移到域名根（届时另起小变更）
