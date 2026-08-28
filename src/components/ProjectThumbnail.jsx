import { HiPhotograph } from 'react-icons/hi'

/**
 * Project image slot.
 * - If `src` is set, renders the real screenshot.
 * - Otherwise renders a labelled placeholder so the layout is already correct.
 * Swap in a real image by setting `image` in src/data/projects.js.
 */
export default function ProjectThumbnail({ src, alt, title }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 via-slate-50 to-accent-50 text-slate-400 transition-transform duration-500 group-hover:scale-105">
      <HiPhotograph size={30} />
      <span className="px-4 text-center text-[11px] font-medium tracking-wider uppercase">
        Screenshot placeholder
      </span>
    </div>
  )
}
