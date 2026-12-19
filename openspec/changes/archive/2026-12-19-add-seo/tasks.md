# Tasks: add-seo

## Phase 1: 页面元信息与 robots.txt

- [x] 1.1 [index.html](file:///d:/Program%20Files%20(x86)/trace_project/my-Website/index.html)：`lang="en"` → `zh-CN`；`<title>` → 「黄安恒 · 全栈工程师」；新增 `<meta name="description">`（初稿文案 ≤160 字符）；主题内联脚本保持原位不动
  - 验证记录：浏览器实测 lang/title/description 三项生效；description 中文 47 字；内联脚本未动
- [x] 1.2 新建 `public/robots.txt`：Googlebot 允许 + 全局允许双记录、零 Disallow；`tsc` 与 dev server 启动正常
  - 验证记录：dist/robots.txt 内容与源文件逐行一致

## Phase 2: 语义化审查修复

- [x] 2.1 `App.tsx`：顶层 fragment → `<main>` 包裹主内容（Navbar 保持在 main 外），仅改包裹元素；浏览器验证站点渲染与交互行为无任何变化（粒子/导航/主题/项目区/锚点滚动全回归）
  - 验证记录：main 唯一且包裹 4 个 section，header 在 main 外；粒子哈希一致、主题持久化、CTA 落位、卡片 hover 全 PASS，控制台 0 error
- [x] 2.2 完成五项审查清单并留档：标题层级（h1 唯一 + 区块 h2）、landmark（header/main）、图片 alt、控件可访问名称、favicon 引用核实（`public/favicon.svg` 存在性 + dist 引用路径）；达标项与修复项记录于任务勾选说明
  - 验证记录：h1 唯一（黄安恒）；h2 我的项目/关于我；5 张 img alt 全非空；按钮 aria-label 在；favicon.svg 存在且 dist 引用已重写为 /my-website/favicon.svg

## Phase 3: 集成验收

- [x] 3.1 元信息与 robots 验证：浏览器确认 `lang`/`title`/`meta description` 生效；`npm run build` 后确认 `dist/robots.txt` 存在且内容一致、`dist/index.html` 元信息正确
  - 验证记录：构建 1.93s 成功；dist 核验四项全过
- [x] 3.2 验收约束：零新增 npm 依赖、零视觉变更（对比修改前后页面截图级核验）、`openspec validate` 通过；确认未引入 OG/sitemap/canonical 等 out-of-scope 内容
  - 验证记录：依赖零变化；回归报告确认全部可见行为不变（含卡片悬浮特效）；grep 无 og:/canonical/sitemap 内容
