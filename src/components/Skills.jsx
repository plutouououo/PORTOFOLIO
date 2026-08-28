import { skillGroups } from '../data/skills'
import Section from './Section'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tech I work with"
      subtitle="Languages and tools picked up across coursework and personal projects."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-slate-200/50">
              <h3 className="mb-5 text-sm font-semibold tracking-wider text-slate-400 uppercase">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <li key={skill.name}>
                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-accent-200 hover:bg-accent-50 hover:text-accent-800">
                        <Icon size={16} style={{ color: skill.color }} />
                        {skill.name}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
