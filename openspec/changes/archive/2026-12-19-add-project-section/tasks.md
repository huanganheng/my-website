# Tasks: add-project-section

## Phase 1: 数据与占位资产

- [x] 1.1 创建 `src/data/projects.ts`：定义 `Project` 类型（`name` / `intro` / `screenshot` / `github`），导出含 4 条占位项目数据的常量数组；文件顶部注释标注「占位数据，真实项目待替换」；`tsc` 通过
- [x] 1.2 制作 4 张本地占位截图 SVG（`src/assets/projects/`）：模拟浏览器窗口样式的矢量占位图，内嵌对应项目名文字；验证 4 个文件存在且被 `projects.ts` 正确引用

## Phase 2: 组件与挂载

- [x] 2.1 创建 `src/components/ProjectCard.tsx`：单卡片渲染四要素（截图 `img` 带 `loading="lazy"` + `decoding="async"` + `alt`、名称、简介、GitHub 链接 `target="_blank" rel="noopener noreferrer"`）；截图容器固定 `aspect-video` + 底色占位（加载失败不塌陷）
- [x] 2.2 创建 `src/components/ProjectSection.tsx`：区块容器（`id="projects"`、区块标题、网格 `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`），消费 `projects.ts` 数据渲染卡片列表
- [x] 2.3 `App.tsx` 中占位 `#projects` section 替换为 `<ProjectSection />`（锚点 id 保持不变）；浏览器验证：项目区在 Hero 正下方、4 张卡片四要素完整、点击 GitHub 链接新标签页打开且原页滚动位置不变

## Phase 3: 交互特效与主题适配

- [x] 3.1 实现悬浮微特效：卡片 `hover:-translate-y-1 hover:shadow-lg` + `transition duration-200`；截图 `group-hover` 轻微放大、容器 `overflow-hidden`；浏览器验证悬浮上浮/阴影、移开恢复无残留（发现并修复 Tailwind v4 translate 属性未纳入过渡的偏差，13 帧采样证实平滑）
- [x] 3.2 验证特效范围不蔓延：grep 确认 `transition` 仅存在于 ProjectCard；浏览器验证 Hero（粒子/文案/CTA）与导航栏无任何悬浮动画；粒子仍完全静止（toDataURL 逐字符相等）
- [x] 3.3 主题适配与懒加载验证：亮/暗两套主题下卡片底色、文字对比度达标；磨砂导航栏滚动过项目区正常；截图 `loading="lazy"` 属性存在（行为留手动确认）

## Phase 4: 集成验收

- [x] 4.1 对照 project-section delta spec 全部场景逐条核验（含 4 个边界场景：GitHub 链接、懒加载、加载失败、移动端堆叠）并记录结果；Hero delta 两处 MODIFIED（CTA 目标、禁动画范围）核验
- [x] 4.2 验收性能与代码标准：零新增 npm 依赖、生产构建成功且首屏 < 2 秒、图片全部 lazy、函数组件/PascalCase/无内联 style；`openspec validate` 通过
