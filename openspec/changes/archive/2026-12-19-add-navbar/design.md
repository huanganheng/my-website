# Design

## Context

站点已有 Hero（`h-dvh` 全屏，内挂 ThemeToggle 于右上角 `top-6 right-6 z-20`）与 `#projects` 占位区块；全局 CSS 已有 `html { scroll-behavior: smooth }`（上一变更遗留，本次直接复用）；主规范 `hero-section` 要求页面无动画、`theme-toggle` 要求切换入口常驻且不依赖动画。用户已确认：模糊效果在滚动离开顶部后才出现；品牌区显示文字「黄安恒」（proposal 记录的假设）。

## Goals / Non-Goals

**Goals:**

- 一条 fixed 顶部导航栏：左品牌名、右三链接，锚点平滑滚动，滚动后磨砂外观
- ThemeToggle 迁入导航栏，消除位置重叠，入口能力不变
- 零新增 npm 依赖；完全遵守主规范禁动画条款（状态切换瞬时）

**Non-Goals:**

- 不做搜索、多级下拉菜单、用户登录注册（proposal out-of-scope）
- 不做汉堡菜单/移动端抽屉（记录的假设：三链接窄屏横排）
- 不做滚动进度指示、当前区块高亮（用户未要求，不猜测需求）

## Decisions

### D1：新建 `Navbar.tsx`，App 层挂载，锚点复用全局 smooth 滚动

导航栏为独立全站组件（后续区块变更只改链接数据），在 `App.tsx` 中 Hero 之前挂载。三个链接用原生 `<a href="#home|#projects|#contact">`，平滑滚动由已有的 `scroll-behavior: smooth` 全局承担，不写 JS 滚动代码、不引入路由。配套改动：Hero section 加 `id="home"`；`App.tsx` 在 `#projects` 之后新增 `<section id="contact">` 占位区块（结构同 projects 占位）。

### D2：滚动状态用 `scrollY > 0` 阈值 + scroll 监听

`useEffect` 挂 `window.addEventListener('scroll')`，用 `useState(false)` 保存 `scrolled`；监听回调里以 `window.scrollY > 0` 判断（顶部=0，离开即磨砂）。回调内做 `scrollY > 0 !== scrolled` 短路判断，避免每次滚动都 setState 触发重渲染。不引入 IntersectionObserver/第三方库。

### D3：磨砂外观 = 半透明底色 + `backdrop-blur`，两套主题、瞬时切换

- 滚动状态类：`bg-white/60 backdrop-blur-md dark:bg-slate-900/60`（半透明底色让 blur 有可模糊的层，同时保证文字对比度；亮暗两套分别定义）
- 未滚动状态：`bg-transparent`，无 blur 类
- 两种状态间**不加** `transition-*` 类——主规范 hero-section「页面 SHALL NOT 包含任何动画效果」，navbar 作为页面一部分遵守；spec 场景「往复滚动状态即时切换」即源于此
- 旧浏览器不支持 `backdrop-filter` 时自然降级为半透明底色（文字仍可读），无需 JS 兜底

### D4：ThemeToggle 迁入导航栏右侧

从 `Hero.tsx` 移除 `absolute top-6 right-6` 包裹层与挂载，在 `Navbar` 右端链接组旁挂载同一组件。`ThemeToggle.tsx` 本体零改动——其初始主题从 `<html>` class 读取，与挂载位置无关。`z` 层级：导航栏 `fixed z-50`（高于 Hero 内容 `z-10` 与粒子层），迁移后 Hero 内不再有 `z-20` 元素。

### D5：层叠与遮挡关系

导航栏高度 `h-16`（4rem）、`fixed top-0 inset-x-0 z-50`。Hero 与占位区块内容均为 flex 居中布局，顶部 4rem 不遮挡视觉中心；锚点跳转落点不做 `scroll-margin-top` 补偿（占位区块与 Hero 居中内容在 4rem 遮挡下仍完整可见，如验收发现遮挡再加一行 CSS，记录为实施期待定项）。

## Risks / Trade-offs

- [`scrollY > 0` 阈值在 iOS 弹性回弹时抖动] → 回弹位置>0 时显示磨砂、=0 时透明，行为符合 spec 字面定义；如验收观感不佳再引入如 `> 24px` 的缓冲阈值（spec 只约定「离开顶部」，实现可调）
- [三个链接窄屏拥挤] → 记录的假设为横排；如移动端观感不佳，属 UI 微调，不改 spec 行为
- [ThemeToggle 迁移后 Hero 右上角空缺] → 符合预期（原位置本会被导航栏覆盖），无功能损失
- [主规范禁动画条款与平滑滚动的既有边界] → 与上一变更结论一致：`scroll-behavior: smooth` 经用户 review 保留，视为「滚动行为」而非「动画」；导航栏沿用同一解释，不扩大范围

## Migration Plan

单文件新增 + 两文件小改（App.tsx / Hero.tsx），无数据与结构迁移。回滚 = 删除 Navbar.tsx 并还原两处小改。

## Open Questions

- 锚点跳转落点是否需要 `scroll-margin-top` 补偿（D5）——留待 Phase 验收时根据实际遮挡情况决定，spec 未约束。
