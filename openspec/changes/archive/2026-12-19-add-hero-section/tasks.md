# Tasks

## Phase 1：部署与主题基础

- [x] 1.1 在 `vite.config.ts` 配置 `base: '/my-website/'`，重启 dev server，验证访问地址变为 `http://localhost:5173/my-website/` 且页面正常
- [x] 1.2 在 `src/index.css` 声明 `@custom-variant dark (&:where(.dark, .dark *));`，并定义亮/暗两套渐变底色与粒子颜色的 CSS 变量，验证手动给 `<html>` 加 `.dark` class 后 `dark:` 类生效、颜色切换
- [x] 1.3 在 `index.html` `<head>` 添加主题初始化内联脚本（localStorage 已存值 > `prefers-color-scheme` > 默认亮色），验证暗色主题下刷新首帧即暗色、无闪屏；清空存储后跟随系统偏好

## Phase 2：主题切换组件

- [x] 2.1 新建 `src/components/ThemeToggle.tsx`（TypeScript 函数组件，PascalCase，样式全 Tailwind）：点击切换 `<html>` class 并持久化到 localStorage，验证亮/暗即时切换、快速连续点击结果与点击次数奇偶一致、无异常
- [x] 2.2 验证持久化边界：有存储值刷新后恢复上次主题；localStorage 不可用（清空/禁用）时回退跟随系统偏好且页面正常渲染

## Phase 3：Hero 与静态粒子

- [x] 3.1 新建 `src/components/ParticleCanvas.tsx`：一次性随机散布渲染（密度按画布面积、设上下限），颜色读取 CSS 变量；`<html>` class 变化时重绘、窗口 resize 时重绘；无 requestAnimationFrame 循环，验证加载后粒子完全静止、切换主题后粒子变色但位置不变、缩放窗口后重绘不模糊
- [x] 3.2 新建 `src/components/Hero.tsx`：`h-dvh` 全屏、垂直水平居中展示 `{{name}}` / `{{role}}` / `{{tagline}}` 占位文案与「查看我的项目」CTA（锚点 `#projects`），验证三行占位符清晰可见、移动端地址栏伸缩无白边裁切
- [x] 3.3 重写 `src/App.tsx`：组装 Hero + `#projects` 最小占位 section，验证页面结构完整、无测试页残留
- [x] 3.4 验证 CTA 行为：点击平滑滚动至 `#projects` 且区块可见；快速连续多次点击不异常、滚动不错乱；（若 review 判定 smooth 滚动属动画，移除 `scroll-behavior` 一行即可改为静态跳转）

## Phase 4：集成验收

- [x] 4.1 对照 specs 两个能力的全部场景逐条核验（含系统偏好首次访问、持久化不可用回退、主题切换无动画、粒子静止），记录核验结果
- [x] 4.2 验收性能与代码标准：零新增 npm 依赖、亮/暗两套渐变下文字对比度 ≥ 4.5:1、组件均符合代码标准（函数组件、无内联 style、PascalCase）、首屏肉眼加载流畅（< 2 秒目标）

## Workflow follow-up

- 全部 Phase 完成且用户确认后，归档本变更（归档会更新 `openspec/specs/`）。
