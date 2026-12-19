# Design: add-about-section

## Context

站点已有 4 个 capability（hero / navbar / project-section / theme-toggle）。本区块为第 5 个 capability，纯增量插入：位于 `ProjectSection` 之后、`#contact` 占位区块之前。内容与视图分离（`data/projects.ts` 先例）延续。

## Goals / Non-Goals

- Goals：照片 + 三段简介两栏展示、品牌标签「赋范空间」、懒加载与防塌陷、主题适配、移动端堆叠
- Non-Goals：联系表单（out-of-scope）、导航栏新增链接、任何动画动效

## Decisions

### D1 — 单组件 `AboutSection.tsx`

区块结构简单（图 + 文 + 标签，一次性渲染），不拆子组件。三段简介在组件内以 `data/about.ts` 导出的字符串数组 `map` 渲染——比硬编码三个 `<p>` 更可替换（真实文案落地只改数据文件）。

### D2 — 内容数据 `src/data/about.ts`

导出 `introParagraphs: string[]`（恰好 3 段）与 `brandLabel: string`（'赋范空间'）。初稿文案基于已知信息（黄安恒 / 全栈工程师 / 热爱技术，专注大语言模型）起草，文件顶部注释标注「初稿文案，待用户确认替换」。

### D3 — 占位照片 `src/assets/avatar-placeholder.svg`

本地 SVG 人像剪影占位图（宪法禁远程资源），与项目区占位截图同一模式：组件引用 → Vite 打包 → 真实照片落地只替换该文件。人像比例选 4:5 竖版（`aspect-[4/5]`，头像类内容惯用比例）。

### D4 — 两栏布局 `grid md:grid-cols-2`，移动端堆叠

桌面端左图右文两列（`md:` 断点起），窄视口自然回落单列（图上文下）。照片列与文字列顶部对齐（`items-start`），简介段落间距 `space-y-4`。

### D5 — 照片懒加载与防塌陷（复用 project-section 模式）

`loading="lazy"` + `decoding="async"` + `alt` 文本；容器固定 `aspect-[4/5]` + 底色 + `overflow-hidden rounded-2xl`——照片加载失败时容器占位不塌陷（spec 边界场景）。

### D6 — 品牌标签：胶囊 badge

`inline-flex rounded-full border px-4 py-1.5 text-sm`，双主题 `dark:` 配对（边框与文字用主题色板）。位于简介段落之后，仅一个标签，不做标签组/标签墙。

### D7 — 无动画约束（主动保持）

本区块不引入任何 `transition` / `animate`。Hero 禁动画 spec 范围外，但站点克制基调延续（项目区特效是用户明确要求的例外，本区域无此授权）。grep 验收点：`src/components/AboutSection.tsx` 不得出现 transition/animate。

### D8 — 不新增导航链接

导航栏维持三链接。用户未要求导航变更；若后续需要，属独立小变更（navbar delta MODIFIED）。

## Risks / Trade-offs

- **[初稿文案上线]** 简介文案未经用户确认 → 数据文件顶部注释 + proposal 假设记录双标注，替换成本为一文件
- **[4:5 照片比例假设]** 真实照片可能是横版或方形 → 容器 `object-cover` 裁切适配，比例不匹配时仍美观；如需精确控制可后续调整
- **[区块插入位置]** 依赖 DOM 顺序（项目区 → about → contact）→ 挂载位置写死在 App.tsx 并留注释，无路由/动态排序，风险可控

## Migration Plan

纯增量：新组件插入 App.tsx 两区块之间，现有组件与规范零改动。

## Open Questions

- 三段简介的初稿文案内容是否符合预期？（proposal 已记录为假设 3，apply 前或验收后用户可直接改 `data/about.ts`）
- 真实照片提供后是否需要裁切指引（建议 4:5 竖版，`object-cover` 自动适配其他比例）
