import { HiAcademicCap, HiLocationMarker, HiCode, HiSparkles } from 'react-icons/hi'
import { site } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'

const factIcons = {
  education: HiAcademicCap,
  location: HiLocationMarker,
  focus: HiCode,
  interests: HiSparkles,
}

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          {/* PLACEHOLDER TEXT - edit site.bio in src/data/site.js */}
          <div className="space-y-5">
            {site.bio.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {site.facts.map((fact) => {
              const Icon = factIcons[fact.icon] ?? HiSparkles
              return (
                <div
                  key={fact.label}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md hover:shadow-slate-200/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                    <Icon size={20} />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">{fact.value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
