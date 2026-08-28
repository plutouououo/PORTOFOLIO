import { FiMail, FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiFileText } from 'react-icons/fi'
import { site } from '../data/site'
import Reveal from './Reveal'

/**
 * Contact links. Anything set to null in site.socials is skipped,
 * so fill in the LinkedIn / Instagram / Twitter URLs to reveal them.
 */
const buildLinks = () => {
  const s = site.socials
  return [
    s.email && { label: 'Email', href: `mailto:${s.email}`, icon: FiMail, value: s.email },
    s.github && { label: 'GitHub', href: s.github, icon: FiGithub, value: '@plutouououo' },
    s.linkedin && { label: 'LinkedIn', href: s.linkedin, icon: FiLinkedin, value: 'Connect with me' },
    s.instagram && { label: 'Instagram', href: s.instagram, icon: FiInstagram, value: 'Follow' },
    s.twitter && { label: 'Twitter', href: s.twitter, icon: FiTwitter, value: 'Follow' },
    site.resume && { label: 'Resume', href: site.resume, icon: FiFileText, value: 'Download CV' },
  ].filter(Boolean)
}

export default function Contact() {
  const links = buildLinks()

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="mb-3 text-sm font-semibold tracking-widest text-accent-600 uppercase">
            Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Let us build something together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Open to internships, freelance work and collaborations. The fastest way to
            reach me is email, but any of these work.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {links.map(({ label, href, icon: Icon, value }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors group-hover:bg-accent-600">
                  <Icon size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">{label}</span>
                  <span className="block truncate text-sm text-slate-500">{value}</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <a
            href={`mailto:${site.socials.email}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/20 transition-all hover:-translate-y-0.5 hover:bg-accent-700"
          >
            <FiMail />
            Say hello
          </a>
        </Reveal>
      </div>
    </section>
  )
}
