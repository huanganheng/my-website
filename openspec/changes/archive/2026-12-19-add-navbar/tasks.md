# Tasks

## Phase 1：结构与基础布局

- [x] 1.1 `src/components/Hero.tsx` 加 `id="home"`；`src/App.tsx` 在 `#projects` 之后新增 `<section id="contact">` 占位区块（结构与 projects 占位一致），验证两个锚点在 DOM 中存在且可定位
- [x] 1.2 新建 `src/components/Navbar.tsx`：`fixed top-0 inset-x-0 z-50 h-16`，左侧品牌名「黄安恒」，右侧横排三个 `<a>`（首页→`#home`、项目→`#projects`、联系我→`#contact`），顶部状态为 `bg-transparent` 无 blur，颜色带 `dark:` 适配；在 `App.tsx` 挂载，验证导航栏固定顶部、三链接与品牌名渲染正确
- [x] 1.3 验证布局无遮挡：Hero 三行文案与 CTA、projects/contact 占位内容均不被 4rem 导航栏遮挡；`tsc -b` 零错误

## Phase 2：滚动状态与导航行为

- [x] 2.1 实现滚动状态切换：`scroll` 监听 + `scrollY > 0` 判定（回调内先短路比较再 setState）；滚动态类为 `bg-white/60 backdrop-blur-md dark:bg-slate-900/60`；不加任何 `transition` 类，验证顶部透明、滚动后磨砂、往复滚动即时切换无动画
- [x] 2.2 验证导航行为：三个链接点击分别平滑滚动至 Hero/`#projects`/`#contact` 且目标可见；快速连续点击（多链接混合 + 单链接连点）最终停在最后目标、无异常；确认代码中无新增 `transition`/`animate`（遵守主规范禁动画）
- [x] 2.3 验证主题适配：亮/暗两套主题下滚动态磨砂外观与文字对比度均达标；磨砂状态中切换主题即时同步、模糊保持

## Phase 3：ThemeToggle 迁移与集成验收

- [x] 3.1 从 `Hero.tsx` 移除 ThemeToggle 挂载（含 `absolute top-6 right-6 z-20` 包裹层），迁入 `Navbar` 右端；`ThemeToggle.tsx` 本体不改，验证切换入口在导航栏常驻可用、Hero 右上角不再有按钮
- [x] 3.2 迁移后回归 theme-toggle 主规范全部行为：点击切换、快速连点、刷新保持、持久化不可用回退、无刷新闪烁、切换无动画
- [x] 3.3 对照 navbar delta spec 全部场景逐条核验并记录结果；验收性能与代码标准：零新增依赖、函数组件/PascalCase/无内联 style、首屏 < 2 秒不受影响；根据实际遮挡情况决定是否需要 `scroll-margin-top` 补偿（design Open Question）

## Workflow follow-up

- 全部 Phase 完成且用户确认后，归档本变更（归档时 navbar delta 合入主规范）
