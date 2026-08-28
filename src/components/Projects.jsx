import { useMemo, useState } from 'react'
import { projects, projectFilters } from '../data/projects'
import ProjectCard from './ProjectCard'
import Section from './Section'
import Reveal from './Reveal'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const visible = useMemo(() => {
    const filter = projectFilters.find((f) => f.label === activeFilter)
    return filter ? projects.filter(filter.match) : projects
  }, [activeFilter])

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I have built"
      subtitle="A mix of coursework and personal experiments. Filter by focus area or project type."
    >
      {/* Filter tabs */}
      <Reveal>
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {projectFilters.map((filter, i) => {
            const isFirstOfTypeGroup =
              filter.group === 'type' && projectFilters[i - 1]?.group !== 'type'
            return (
              <span key={filter.label} className="contents">
                {isFirstOfTypeGroup && (
                  <span
                    aria-hidden="true"
                    className="mx-1 hidden h-6 w-px bg-slate-200 sm:block"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter.label)}
                  aria-pressed={activeFilter === filter.label}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    activeFilter === filter.label
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              </span>
            )
          })}
        </div>
      </Reveal>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          No projects in this category yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 90} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
