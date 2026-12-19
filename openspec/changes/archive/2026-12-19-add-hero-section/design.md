# Design

## Context

项目为全新 React 19 + Vite 7 + TypeScript + Tailwind CSS v4 静态站点（动机见 proposal.md - Why），当前 `src/App.tsx` 是脚手架测试页，无路由、无其他区块。性能约束：首屏加载 < 2 秒；部署约束：GitHub Pages `/my-website/` 前缀。用户已拍板：粒子为完全静态（一次性渲染，无动画循环）；文案使用占位符。

## Goals / Non-Goals

**Goals:**

- 单页首屏结构：Hero 全屏层 + `#projects` 占位区块，两层均为普通文档流区块，不引入路由
- 主题系统以「可复用的全站基础能力」形态落地，后续任何区块零成本跟随主题
- 零新增 npm 依赖

**Non-Goals:**

- 不做导航栏、后端 API、项目区块真实内容（见 proposal out-of-scope）
- 不做任何页面动画；唯一例外候选是 CTA 锚点滚动的 `scroll-behavior: smooth`（见 Open Questions）
- 不引入组件库、状态管理库（主题状态用 React state + 原生 API 即可）

## Decisions

### D1：粒子用 Canvas 自绘静态渲染，不用粒子库

粒子（`ParticleCanvas.tsx`）在 `useEffect` 中一次性执行：按画布面积计算粒子数 → 随机散布 → 绘制光点 → 结束。无 `requestAnimationFrame` 循环。

- 备选 `@tsparticles/react`：gzip 约 40–100KB，直接威胁首屏 < 2 秒约束，且其核心价值（动画引擎）在本变更中完全用不上，否决
- 备选纯 CSS 渐变：无法呈现「粒子感」，否决
- 粒子参数（半径 0.8–2px、低透明度发光感、稀疏密度）由设计常量控制，密度随画布面积缩放并设上下限

### D2：粒子颜色经 CSS 变量读取，主题切换时重绘

渐变底色与粒子颜色均定义在 CSS 变量中（亮/暗两套，配合 Tailwind `dark:` 变体）。Canvas 渲染时读取 `getComputedStyle` 中的变量值；监听 `<html>` class 变化（`MutationObserver`）触发一次性重绘。这样颜色配置只有一处（CSS），组件不硬编码色值。

### D3：主题切换用 Tailwind v4 class 策略 + 三级优先级

- `index.css` 声明 `@custom-variant dark (&:where(.dark, .dark *));`，将 v4 默认的 media 策略改为 class 策略——这是 v4 的必改项，否则 `dark:` 不受手动切换控制
- 主题解析优先级：`localStorage` 已存值 > `matchMedia('prefers-color-scheme: dark')` > 默认亮色
- 主题初始化脚本内联在 `index.html` `<head>`（约 10 行原生 JS），首帧前完成 `<html>` class 设置，消除 FOUC；React 侧 `ThemeToggle.tsx` 只负责切换与写入 localStorage
- 读写 key 约定为单一常量（如 `theme`），值域 `light` / `dark`，避免多处硬编码字符串

### D4：全屏高度用 `h-dvh`

移动端地址栏伸缩会使 `h-screen`（`100vh`）产生白边或裁切，`h-dvh`（`100dvh`）随动态视口变化，直接满足 specs 中「视口变化仍完整覆盖」场景。

### D5：CTA 用锚点 + 占位区块，不引入路由

CTA 为 `<a href="#projects">`，页面尾部放最小占位 `<section id="projects">`。站点为单页且无任何路由需求，引入 react-router 属于过早设计。Vite `base` 设为 `/my-website/`（部署前提），本地 dev 地址随之变为 `http://localhost:5173/my-website/`。

### D6：组件拆分

`Hero.tsx`（文案 + CTA + 布局）、`ParticleCanvas.tsx`（纯背景图层，`aria-hidden`）、`ThemeToggle.tsx`（切换按钮）。均为 TypeScript 函数组件，样式全部 Tailwind class，遵守代码标准。

## Risks / Trade-offs

- [亮色渐变偏浅导致文字对比度不足] → 选定渐变色值时按 WCAG AA（≥ 4.5:1）校验文字前景色，两套主题分别校验
- [窗口 resize 后 Canvas 被拉伸模糊或粒子密度失衡] → resize 时重新计算画布尺寸并一次性重绘（仍无动画循环）
- [MutationObserver 监听 class 的方案比事件总线隐蔽] → 若 apply 阶段发现不稳，退化为 ThemeToggle 切换时直接调用 Canvas 重绘（组件间显式调用），行为不变
- [本地 dev 地址从 `/` 变为 `/my-website/` 可能引起困惑] → 在 tasks 中注明，验收时使用新地址

## Migration Plan

单文件替换式变更，无需迁移：`App.tsx` 测试页内容被替换，无其他功能依赖。回滚 = 还原该次实现提交。

## Open Questions

- CTA 平滑滚动（CSS `scroll-behavior: smooth`）是否算用户所指的「动画效果」？spec 当前按「平滑滚动」编写；若用户认为算动画，移除该 CSS 属性即为静态跳转，一行改动，不影响其他设计。
