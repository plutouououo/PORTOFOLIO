import { FiGithub, FiExternalLink } from 'react-icons/fi'
import ProjectThumbnail from './ProjectThumbnail'

export default function ProjectCard({ project }) {
  const { title, description, type, tech, repo, demo, image } = project
  const isPersonal = type === 'Personal'

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-xl hover:shadow-slate-200/60">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <ProjectThumbnail src={image} title={title} />
        <span
          className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur ${
            isPersonal
              ? 'bg-accent-600/90 text-white'
              : 'bg-white/90 text-slate-700 ring-1 ring-slate-200'
          }`}
        >
          {type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold break-words text-slate-900">{title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-2">
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <FiGithub size={14} />
              Code
            </a>
          )}
          {/* Demo button only renders when a demo URL exists */}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-700"
            >
              <FiExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
