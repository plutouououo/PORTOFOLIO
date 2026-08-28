import { FiGithub, FiMail, FiArrowUp } from 'react-icons/fi'
import { site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        <p className="text-sm text-slate-500">
          &copy; {year} {site.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-accent-600"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={`mailto:${site.socials.email}`}
            aria-label="Email"
            className="text-slate-400 transition-colors hover:text-accent-600"
          >
            <FiMail size={18} />
          </a>
          {/* <span className="text-sm text-slate-400">Built with React &amp; Tailwind</span> */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-accent-300 hover:text-accent-600"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
