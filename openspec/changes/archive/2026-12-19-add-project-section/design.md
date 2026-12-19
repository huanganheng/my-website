# Design: add-project-section

## Context

项目区是站点第三个 capability。现有结构：Hero（粒子背景、禁动画）+ 固定导航栏 + 主题系统（class 策略 + CSS 变量）。App.tsx 中已有 `#projects` 空占位 section，CTA 与导航链接均已指向它——本次是「占位升级为真实内容」，不是新锚点接入。

## Goals / Non-Goals

- Goals：卡片式项目展示（≥4 卡）、悬浮微特效、截图懒加载、响应式网格、CTA 目标名副其实
- Non-Goals：详情页路由、搜索/筛选、真实项目数据、Hero 或导航栏的任何动效

## Decisions

### D1 — 数据与视图分离：`src/data/projects.ts`

项目数据定义为类型化常量数组（`name` / `intro` / `screenshot` / `github`），组件只消费数据渲染卡片。理由：用户真实项目数据尚未提供，占位 → 真实的替换成本必须收敛为「只改一个文件」。字段以本次四要素为准，不预留过度字段。

### D2 — 占位截图：本地 SVG 资产（`src/assets/projects/*.svg`）

4 张占位截图用本地 SVG（模拟浏览器窗口样式的矢量占位图，内嵌项目名文字）。理由：项目宪法禁止远程图片资源；SVG 体积小、可缩放不失真、方便后续整目录替换为真实截图。`<img src>` 直接引用（Vite 打包）。

### D3 — 组件拆分：`ProjectSection.tsx` + `ProjectCard.tsx`

- `ProjectSection`：区块容器（`id="projects"`、标题、网格容器），消费 `projects.ts`
- `ProjectCard`：单卡片（截图 + 名称 + 简介 + GitHub 链接），props 接收单条项目数据
- PascalCase 函数组件，符合项目宪法代码标准

### D4 — 悬浮微特效：Tailwind 工具类 + 200ms transition

`hover:-translate-y-1 hover:shadow-lg transition-[transform,box-shadow] duration-200 ease-out`（截图区域另加 `group-hover:scale-[1.03]`，容器 `overflow-hidden`）。零新增依赖。**动画边界**（spec 特效范围不蔓延场景的落实）：transition 类只出现在 ProjectCard；Hero 与 Navbar 继续保持无 transition——hero-section 主规范 R2 的范围收窄（页面级 → Hero 区域级）即为此开。

### D5 — 截图懒加载：`loading="lazy"` + `decoding="async"`

浏览器原生懒加载，零 JS 成本，满足宪法性能约束（首屏 < 2 秒且所有图片 lazy）。配套 `alt` 文本（spec 可访问性）与加载失败占位样式：容器固定宽高比（`aspect-video`）+ 底色，图片失败时占位底色不塌陷。

### D6 — 网格断点：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`

移动端单列、平板两列、桌面四列（4 卡片恰好单行）。理由：项目数最小值为 4，四列网格在桌面端一行排满、信息密度最高；卡片宽度缩水风险由 `gap` 与最小内容宽度约束兜底。此为记录的假设，review 可调。

### D7 — GitHub 链接：`target="_blank"` + `rel="noopener noreferrer"`

新标签页打开（spec 边界场景），`noopener` 防标签劫持。占位数据中链接指向示例 GitHub 地址，真实替换随 D1 数据文件进行。

### D8 — 主题适配：复用 `dark:` 约定 + CSS 变量既有模式

卡片底色 `bg-white dark:bg-slate-800`、文字 `slate-*` 双主题配对、阴影用带透明度的中性色。不引入新的 CSS 变量——项目区不需要主题联动重绘（无 canvas），纯工具类即可。

## Risks / Trade-offs

- **[动画先例]** 项目卡片是站点首个 transition 动画 → 以 spec「特效范围不蔓延」场景 + grep 验收双保险，Hero/Navbar 代码中不得出现新 transition
- **[占位内容上线]** 占位项目可能被误当真实作品 → 卡片数据文件顶部注释标注「占位数据」，proposal 明确真实数据属后续工作
- **[四列拥挤]** 桌面 1600px 以下四列卡片可能偏窄 → 接受该 trade-off（个人站典型视口 1920px），窄于预期时网格自动换行为 2 列（`lg` 断点以下已是 2 列）

## Migration Plan

纯增量：新组件挂载替换 App.tsx 中的占位 section（替换而非删除锚点——`id="projects"` 保持），Hero/Navbar/主题系统代码零改动。

## Open Questions

- 「项目的见解」按上下文理解为**项目简介**（一两句话说明项目做什么/亮点）；若指更长的个人心得段落，任务 1.1 数据结构调整即可
- 截图懒加载的边界验证依赖浏览器 DevTools 网络面板，自动化环境无法直接观察请求时序——计划以「viewport 外图片 `loading` 属性存在 + 容器占位不塌陷」做静态验证，行为留手动确认项
