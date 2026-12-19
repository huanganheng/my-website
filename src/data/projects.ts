// 项目数据 —— 占位数据：真实项目待替换，仅需修改本文件与 src/assets/projects/ 下的截图资产
import tracePlatform from '../assets/projects/trace-platform.svg'
import autoReport from '../assets/projects/auto-report.svg'
import lineageExplorer from '../assets/projects/lineage-explorer.svg'
import personalSite from '../assets/projects/personal-site.svg'

export interface Project {
  name: string
  intro: string
  screenshot: string
  github: string
}

export const projects: Project[] = [
  {
    name: 'Trace 分布式追踪平台',
    intro: '面向微服务的全链路调用追踪与性能分析平台，支持秒级定位慢查询与异常节点。',
    screenshot: tracePlatform,
    github: 'https://github.com/huanganheng/trace-platform',
  },
  {
    name: 'AutoReport 报告生成器',
    intro: '数据日报/周报自动化生成工具，从取数、渲染到导出 PDF 全流程无人值守。',
    screenshot: autoReport,
    github: 'https://github.com/huanganheng/auto-report',
  },
  {
    name: '数仓血缘探查工具',
    intro: '表级与任务级双维度血缘追溯，一键展开上下游依赖链路，辅助影响面评估。',
    screenshot: lineageExplorer,
    github: 'https://github.com/huanganheng/lineage-explorer',
  },
  {
    name: '个人品牌站',
    intro: '基于 React + Tailwind v4 的响应式个人站点，静态粒子背景与亮暗双主题。',
    screenshot: personalSite,
    github: 'https://github.com/huanganheng/my-website',
  },
]
