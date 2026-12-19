# Proposal

## Why

站点目前只有 Hero 与 projects 占位区块，访客除 Hero 内单个 CTA 外没有任何全局导航手段，无法快速在区块之间跳转。添加一个固定顶部的导航栏是个人品牌站的标准配置：它让「首页 / 项目 / 联系我」三个入口在任意滚动位置始终可达，同时磨砂背景在内容滚动经过时保持文字可读性。

## What Changes

- 新增固定顶部的导航栏组件：左侧显示品牌名「黄安恒」，右侧为「首页 / 项目 / 联系我」三个导航链接
- 导航链接点击后平滑滚动至对应 section：首页 → Hero（新增 `id="home"`）、项目 → `#projects`（已存在）、联系我 → `#contact`（新增占位 section）
- 导航栏外观随滚动状态变化：页面在顶部时透明无底色；滚动离开顶部后出现半透明底色 + backdrop-blur 磨砂模糊，状态切换瞬时完成（不带过渡动画，遵守 hero-section 主规范的禁动画条款）
- 导航栏颜色完整适配亮/暗两套主题
- ThemeToggle（主题切换按钮）从 Hero 右上角迁入导航栏右侧，消除与固定导航栏的位置重叠

已记录的假设（用户未明确指定，均可在 review 时调整）：

- 品牌区显示文字「黄安恒」而非 logo 图片（用户原话为「logo 或者名字」，无图片素材，与 Hero 品牌一致）
- 移动端窄屏下三个导航链接保持横排（三个短词可容纳），不做汉堡菜单

## Capabilities

### New Capabilities

- `navbar`: 全站固定顶部导航栏能力——品牌区展示、三链接锚点导航、滚动状态外观（透明 → 半透明磨砂）、亮暗主题适配

### Modified Capabilities

（无——ThemeToggle 迁移只改变其挂载位置，theme-toggle 能力的所有 requirement（提供入口、持久化、恢复、无闪烁、无动画）行为不变；hero-section 的 requirement 也不因新增 `id="home"` 或移除 ThemeToggle 而改变）

## Impact

- **新增**：`src/components/Navbar.tsx`
- **修改**：`src/App.tsx`（挂载 Navbar、新增 `#contact` 占位 section）、`src/components/Hero.tsx`（加 `id="home"`、移除内部 ThemeToggle 挂载）
- **不修改**：`ThemeToggle.tsx`（组件本身零改动，仅挂载位置变化）、`src/index.css`（全局 `scroll-behavior: smooth` 已存在，锚点导航直接复用）、主规范 `openspec/specs/`（无 requirement 变更）
- **对现有功能的影响评估**：
  - Hero 右上角原 ThemeToggle 位置被固定导航栏覆盖——迁移后切换入口仍在页面常驻可见，功能不丢失
  - 导航栏 fixed 覆盖页面顶部约 4rem 高度——Hero 内容为垂直居中布局，不受遮挡；projects/contact 占位区块为 flex 居中，不受遮挡
  - 静态粒子（hero-section 主规范）与主题三级优先级（theme-toggle 主规范）行为完全不受影响
  - 零新增 npm 依赖，首屏 < 2 秒约束不受威胁
