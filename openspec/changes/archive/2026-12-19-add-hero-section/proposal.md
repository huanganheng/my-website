# Proposal

## Why

个人品牌站目前只有一个脚手架测试页，没有真正的首屏内容。Hero Section 是访客对站点和他本人的第一印象，也是后续所有区块（项目、经历等）的视觉基调，需要最先落地。

## What Changes

- 新增全屏高度（`h-dvh`）的 Hero Section：居中展示名字（黄安恒）、职业（全栈工程师）、一句话介绍（热爱技术，专注大语言模型）
- 背景采用两层叠加：CSS 渐变底色 + Canvas 一次性渲染的静态粒子（随机散布，无动画循环）
- CTA 按钮「查看我的项目」：锚点平滑滚动到 `#projects` 占位区块
- 新增亮/暗主题切换能力：`<html>` 挂 `.dark` class + `localStorage` 记忆 + `<head>` 内联脚本防刷新闪烁（FOUC）；主题优先级为 手动选择 > 系统 `prefers-color-scheme` > 默认亮色
- 在 `vite.config.ts` 配置 `base: '/my-website/'`（GitHub Pages 部署前提，本变更先配上避免后续返工）

## Capabilities

### New Capabilities

- `hero-section`：首屏展示行为——全屏布局、文案占位、渐变与静态粒子背景、CTA 跳转 `#projects` 的可见性与交互要求
- `theme-toggle`：亮/暗主题切换——切换按钮行为、主题持久化、刷新后主题恢复、粒子与界面颜色随主题联动

### Modified Capabilities

（无——项目尚无已有 capability）

## Impact

- **受影响代码**：
  - `src/App.tsx`：现有测试页内容被替换为 Hero Section 结构
  - `src/index.css`：在 `@import "tailwindcss"` 基础上追加 `@custom-variant dark` 与渐变/主题相关自定义样式
  - `index.html`：`<head>` 追加主题初始化内联脚本；`<html>` 需携带 class 供脚本写入
  - `vite.config.ts`：新增 `base` 配置
  - 新增组件文件：`src/components/Hero.tsx`、`src/components/ParticleCanvas.tsx`、`src/components/ThemeToggle.tsx`（PascalCase、TypeScript 函数组件）
- **依赖影响**：零新增 npm 依赖（Canvas 用浏览器原生 API，主题切换用原生 localStorage 与 matchMedia）
- **对现有功能的影响**：测试页计数按钮被移除（无其他功能依赖它）；dev server 与构建流程不变；`base` 配置会使本地 dev 地址变为 `/my-website/`
- **out-of-scope（严禁开发）**：
  - 不做任何动画效果：页面元素不做渐入/过渡动画，Canvas 粒子完全静态（不漂浮、不闪烁、无 requestAnimationFrame 循环）
  - 不做导航栏
  - 不做后端 API（站点保持纯静态）
  - 不做 `#projects` 区块的真实内容（仅放占位 section 供锚点跳转）
