# Spec Delta

## MODIFIED Requirements

### Requirement: 静态粒子渐变背景

Hero 背景 SHALL 由 CSS 渐变底色与静态粒子图层叠加构成。粒子在页面加载时一次性随机散布渲染，SHALL NOT 产生任何运动（不漂浮、不闪烁）。Hero 区域内 SHALL NOT 包含任何动画效果；页面其他区块（如项目展示区）的动画约束由各自 capability 定义，不受本 requirement 约束。

#### Scenario: 加载后粒子静止

- **GIVEN** 页面加载完成
- **WHEN** 用户停留观察任意时长
- **THEN** 粒子位置与外观保持完全静止，Hero 区域内无任何元素发生运动

#### Scenario: 主题切换后粒子依然静止

- **GIVEN** 页面处于亮色或暗色主题
- **WHEN** 用户切换主题
- **THEN** 粒子颜色更新为新主题配色，位置不变，仍保持静止

### Requirement: CTA 跳转项目区块

Hero 区域 SHALL 包含一个「查看我的项目」CTA 按钮，点击后页面 SHALL 平滑滚动至 `#projects` 项目展示区块（真实内容区块，非占位）。

#### Scenario: 点击 CTA 滚动到项目区块

- **GIVEN** 用户位于首屏 Hero 区域
- **WHEN** 用户点击「查看我的项目」按钮
- **THEN** 页面平滑滚动至项目展示区块，区块标题与项目卡片可见

#### Scenario: 快速连续点击

- **GIVEN** 用户位于首屏
- **WHEN** 用户快速连续多次点击 CTA 按钮
- **THEN** 页面滚动行为正常，不抛出异常，不出现滚动错乱
