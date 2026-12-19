# Proposal: add-seo

## Why

站点即将部署到 GitHub Pages（`/my-website/` 路径），但当前对搜索引擎完全"匿名"：`<title>` 是项目代号 `my-website`、`<html lang="en">` 与中文内容不符、无 `<meta name="description">`、`App.tsx` 顶层缺 `<main>` landmark。这些直接影响搜索结果展示质量与爬虫对页面结构的理解。本次以最小成本补齐 SEO 基础三件套：页面元信息、语义化结构、爬虫许可。

## What Changes

1. **新增 `seo` capability**：
   - **页面元信息**：`<title>` 设为「黄安恒 · 全栈工程师」；新增中文 `<meta name="description">`（≤160 字符，基于已知信息起草）；`lang` 修正为 `zh-CN`
   - **语义化结构**：审查现有 HTML 语义（h1 唯一性、区块标题、landmark、图片 alt、控件可访问名称），修复发现项（已知：`App.tsx` 顶层 fragment 需改为 `<main>` 包裹主内容，导航 header 置于 main 外），达标项记录留档
   - **robots.txt**：`public/robots.txt` 允许 Googlebot 与所有爬虫索引全站，构建时复制进 `dist/`
2. **零功能变更**：页面视觉与交互行为完全不变；meta 与结构性修改不触碰任何组件逻辑。

## Capabilities

### New

- `seo`

### Modified

- 无。本变更为纯增量：所有已归档 capability（hero / navbar / project-section / theme-toggle）的 requirement 不受影响；语义化修复（`<main>` 包裹）不改变任何已定义的可见行为。

## Impact

- **受影响文件**：[index.html](file:///d:/Program%20Files%20(x86)/trace_project/my-Website/index.html)（title/description/lang）、`src/App.tsx`（fragment → `<main>` 包裹，仅改包裹元素）、`public/robots.txt`（新建）
- **不影响**：主题初始化内联脚本（保留原位与逻辑）、全部组件、粒子背景、导航与主题行为
- **零新增 npm 依赖**
- **记录的假设**（review 可调）：
  1. title 格式「黄安恒 · 全栈工程师」、description 初稿文案基于已知信息起草，待用户确认
  2. robots.txt 同时允许 Googlebot 与全局（`User-agent: *`）——显式声明意图且不阻碍其他搜索引擎
  3. favicon 引用 `/favicon.svg` 由 Vite base 自动重写，apply 阶段核实文件存在性（审查项）
- **GitHub Pages 生效说明**：项目站点 robots.txt 部署后位于 `/my-website/robots.txt`；`huanganheng.github.io` 主域默认无限制，爬虫可正常索引项目页，文件同时为未来自定义域名做准备

## Out of Scope

- **社交标签**：Open Graph / Twitter Card 不做（用户已确认，后续单独变更）
- **sitemap.xml**：单页站点，当前无聚合价值（后续若有路由可加）
- **canonical 链接**：未在本次范围（GitHub Pages 项目页路径明确，暂无重复内容风险）
- **结构化数据（JSON-LD）**：Person/Website schema 属进阶 SEO，不在基础三件套
- **任何视觉/交互变更**：本变更不产生用户可见行为差异
