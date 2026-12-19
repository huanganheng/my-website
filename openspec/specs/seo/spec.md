# seo Specification

## Purpose

定义站点 SEO 基础能力：搜索引擎可正确读取的页面元信息、机器可理解的语义化文档结构、以及对爬虫的显式索引许可。该能力不产生可见 UI 变化，服务于搜索排名与社交预览之外的搜索结果展示。

## Requirements

### Requirement: 页面元信息

站点 HTML SHALL 声明中文语言（`lang="zh-CN"`）；`<title>` SHALL 为「黄安恒 · 全栈工程师」；`<head>` SHALL 包含 `<meta name="description">`，内容为不超过 160 字符的中文站点描述，涵盖身份（全栈工程师）与方向（大语言模型）。

#### Scenario: 页面元信息正确呈现

- **GIVEN** 用户或爬虫加载站点
- **WHEN** 查看 HTML 文档的 head 区域
- **THEN** `lang="zh-CN"`，`<title>` 为「黄安恒 · 全栈工程师」，`meta description` 为非空中文描述且不超过 160 字符

#### Scenario: 浏览器标签页与搜索结果展示

- **GIVEN** 用户在浏览器中打开站点或将站点链接提交给搜索引擎
- **WHEN** 查看浏览器标签页标题或搜索结果条目
- **THEN** 标题展示「黄安恒 · 全栈工程师」而非项目代号，描述展示中文站点简介

### Requirement: 语义化文档结构

页面 SHALL 具备正确的语义化结构：全页 SHALL 恰好一个 `<h1>`；已实现内容的项目展示区等区块 SHALL 具备 `<h2>` 级区块标题；主内容 SHALL 包裹在 `<main>` landmark 中（导航 `header` 位于 main 之外）；所有 `<img>` SHALL 提供非空 `alt`；交互控件 SHALL 具备可访问名称。

#### Scenario: 标题层级正确

- **GIVEN** 爬虫或辅助技术解析页面 DOM
- **WHEN** 遍历标题元素
- **THEN** `<h1>` 恰好一个（Hero 的名字标题），项目展示区等已实现区块各有 `<h2>`，无层级跳跃

#### Scenario: landmark 结构完整

- **GIVEN** 辅助技术或爬虫解析页面
- **WHEN** 识别页面 landmark
- **THEN** 导航位于 `header`（banner），主内容位于唯一 `<main>` 中，无内容游离于 landmark 之外

#### Scenario: 图片与控件可访问（边界）

- **GIVEN** 页面包含全部图片与交互控件
- **WHEN** 遍历 `<img>` 与按钮类控件
- **THEN** 所有 `<img>` 均有非空 `alt`，主题切换按钮具备 `aria-label` 可访问名称

### Requirement: 爬虫索引许可

站点 SHALL 提供 `robots.txt`（位于 `public/`，构建后随 `dist/` 发布）：明确允许 Googlebot 抓取全站，同时允许所有其他爬虫（`User-agent: *`），SHALL NOT 包含任何 `Disallow` 规则。

#### Scenario: robots.txt 内容正确

- **GIVEN** 部署后的站点根路径
- **WHEN** 爬虫请求 `robots.txt`
- **THEN** 文件存在，包含允许 Googlebot 的记录与全局允许记录，无任何 `Disallow` 条目

#### Scenario: 构建产物包含 robots.txt（边界）

- **GIVEN** 执行生产构建
- **WHEN** 检查 `dist/` 目录
- **THEN** `robots.txt` 存在于构建产物中，内容与源文件一致
