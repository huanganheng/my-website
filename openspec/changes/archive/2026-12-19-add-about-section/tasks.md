# Tasks: add-about-section

## Phase 1: 内容数据与占位资产

- [x] 1.1 创建 `src/data/about.ts`：导出 `introParagraphs`（恰好 3 段初稿文案，基于已知信息起草）与 `brandLabel`（'赋范空间'）；文件顶部注释标注「初稿文案，待用户确认替换」；`tsc` 通过
- [x] 1.2 制作本地占位人像 SVG（`src/assets/avatar-placeholder.svg`）：人像剪影 + 占位说明文字，竖版 4:5 比例；验证文件被正确引用

## Phase 2: 组件与挂载

- [x] 2.1 创建 `src/components/AboutSection.tsx`：区块容器（`id="about"`、标题、`grid md:grid-cols-2` 两栏）；左侧照片（`loading="lazy"` + `decoding="async"` + `alt` + `aspect-[4/5]` 容器防塌陷）；右侧三段简介（数据文件 `map` 渲染）；简介下方品牌标签胶囊
- [x] 2.2 `App.tsx` 中 ProjectSection 与 `#contact` 占位之间挂载 `<AboutSection />`（留注释标明位置）；浏览器验证：桌面端左图右文两栏、区块位于项目区之后联系区块之前、三段简介完整、品牌标签展示
  - 验证记录：区块顺序 home→projects→about→contact；双列 350.4px×2 同行；段间距 [16px,16px] 均匀；容器 0.800 比例精确 4:5

## Phase 3: 集成验收

- [x] 3.1 边界与主题核验：照片 `loading="lazy"` 属性存在（行为留手动确认）；人为置无效照片 src 验证布局不塌陷；亮/暗主题切换后简介与标签可读性达标；窄视口堆叠为上图下文、无横向溢出
  - 验证记录：src 失效容器 350×438 不塌陷；胶囊对比度暗 7.98:1 / 亮 7.24:1；375px 单列无溢出；粒子 toDataURL 哈希一致（501 非透明像素恒定）
- [x] 3.2 验收约束与性能：grep 确认 AboutSection 无 `transition`/`animate`；导航栏三链接与 Hero CTA 行为不变（回归）；零新增 npm 依赖、生产构建成功、函数组件/PascalCase/无内联 style；`openspec validate` 通过
  - 验证记录：grep 仅注释命中；导航/CTA 回归 PASS；控制台 0 error 0 warning
