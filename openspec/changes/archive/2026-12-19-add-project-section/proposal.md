# Proposal: add-project-section

## Why

站点当前只有首屏自我介绍（Hero）和两个空占位区块。项目展示是个人品牌站的核心说服力来源：访客在了解「我是谁」之后，最需要看到「我做过什么」。本次将 Hero 下方的 `#projects` 占位区块升级为真实的卡片式项目展示区，同时让 Hero CTA 的跳转目标名副其实。

## What Changes

1. **新增 `project-section` capability**：
   - 位于 Hero 正下方的独立区块（`#projects`）
   - 卡片式布局，每张卡片包含：项目截图、项目名称、项目简介、GitHub 链接
   - 最少展示 4 个项目卡片
   - 鼠标悬浮时卡片呈现克制的微特效（上浮 + 阴影加深）
   - 所有项目截图使用浏览器原生 lazy loading（项目宪法性能约束）
2. **修改 `hero-section` capability（2 处 requirement）**：
   - 「CTA 跳转项目区块」：目标描述从「占位区块」更新为项目展示区（占位文字被真实内容取代，锚点 `#projects` 本身不变）
   - 「静态粒子渐变背景」：将「页面 SHALL NOT 包含任何动画效果」的范围从页面级收窄为 Hero 区域级——用户明确要求项目区具备悬浮特效，原页面级表述与之一致性冲突（Hero 区域内无任何动画的原意不变）
3. **数据占位**：用户未提供真实项目数据，先以 4 个示例项目（本地占位截图 SVG + 示例 GitHub 链接）落地结构与交互；真实内容后续仅替换数据文件，不改组件。

## Capabilities

### New

- `project-section`

### Modified

- `hero-section`：CTA 目标描述更新（占位 → 项目展示区）；禁动画范围由页面级收窄为 Hero 区域级

## Impact

- **受影响文件**：`src/App.tsx`（占位 `#projects` section 替换为 `ProjectSection` 组件）；Hero 组件本体零改动（CTA 锚点已指向 `#projects`，无需修改）
- **新增文件**：`src/data/projects.ts`（项目数据）、`src/components/ProjectSection.tsx`、`src/components/ProjectCard.tsx`、`src/assets/` 下 4 张占位截图 SVG
- **不影响**：导航栏（「项目」链接目标同为 `#projects`，行为不变）、主题切换系统（新组件遵循 `dark:` 约定）、粒子背景（Hero 内禁动画范围收窄但首屏行为完全不变）
- **零新增 npm 依赖**：卡片、网格、悬浮特效全部用 Tailwind 工具类实现
- **风险**：悬浮特效是站点首个允许的 transition 动画，需在 delta spec 中明确其边界（仅项目卡片、仅悬浮交互），防止范围蔓延到 Hero/导航栏

## Out of Scope

- **项目详情页**：卡片不做「查看详情」入口，点击卡片不跳转独立路由（严禁开发）
- **项目搜索/筛选功能**：不做项目关键词搜索、分类筛选、标签过滤（严禁开发）
- **真实项目数据与截图填充**：用户未提供，本次使用占位数据（不属 out-of-scope 红线，但明确不在本次范围内）
- **Hero 区域动画**：粒子、文案、CTA 的一切动效依旧禁止（原约束不变，仅范围收窄）
- **导航栏行为变更**：导航链接、滚动磨砂等已归档能力不做任何修改
