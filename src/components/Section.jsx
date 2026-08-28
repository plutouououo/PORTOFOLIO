import Reveal from './Reveal'

/** Shared section wrapper: consistent padding, max width and heading style. */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {(eyebrow || title) && (
          <Reveal>
            <div className="mb-12 max-w-2xl">
              {eyebrow && (
                <p className="mb-3 text-sm font-semibold tracking-widest text-accent-600 uppercase">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {subtitle}
                </p>
              )}
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
