import type { Project } from '../data/projects'

function ProjectCard({ project }: { project: Project }) {
  return (
    // 悬浮微特效：上浮 + 阴影加深（transition 仅允许出现在项目卡片，Hero/导航栏保持无动画）
    // 注意 Tailwind v4 的 hover:-translate-y-1 走 CSS translate 属性（非 transform），过渡属性必须包含 translate
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-[translate,transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <div className="aspect-video overflow-hidden bg-slate-100 dark:bg-slate-700">
        <img
          src={project.screenshot}
          alt={`${project.name} 截图`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{project.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.intro}</p>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          GitHub 仓库 →
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
