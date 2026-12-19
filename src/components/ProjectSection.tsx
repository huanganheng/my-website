import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

function ProjectSection() {
  return (
    <section id="projects" className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">我的项目</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
