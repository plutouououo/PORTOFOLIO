import { HiArrowDown } from 'react-icons/hi'
import { FiGithub, FiMail } from 'react-icons/fi'
import { site } from '../data/site'
import Reveal from './Reveal'

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* soft background wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-accent-100/60 blur-3xl" />
        <div className="absolute top-40 -left-32 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-white px-4 py-1.5 text-xs font-medium text-accent-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
                </span>
                Open to internships &amp; collaborations
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                {site.name}
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-4 text-xl font-semibold text-accent-600 sm:text-2xl">
                {site.tagline}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {site.intro}
              </p>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/20 transition-all hover:-translate-y-0.5 hover:bg-accent-700"
                >
                  View Projects
                  <HiArrowDown />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50"
                >
                  <FiMail />
                  Contact Me
                </button>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-accent-600"
              >
                <FiGithub />
                github.com/plutouououo
              </a>
            </Reveal>
          </div>

          {/* PROFILE PHOTO (circular) - placeholder until site.photo is set */}
          <Reveal delay={200} className="order-first md:order-none">
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent-200 via-white to-teal-100 blur-xl" />
                <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-accent-500 to-accent-700 shadow-xl sm:h-56 sm:w-56">
                  {site.photo ? (
                    <img src={site.photo} alt={site.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-white">
                      <span className="text-5xl font-bold tracking-tight sm:text-6xl">
                        {site.initials}
                      </span>
                      <span className="mt-1 text-[10px] font-medium tracking-widest uppercase opacity-70">
                        Add photo
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
