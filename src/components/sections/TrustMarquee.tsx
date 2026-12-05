import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'

export function TrustMarquee() {
  const { t } = useLanguage()
  const prefersReducedMotion = useReducedMotion()
  const items = t.marquee.items

  if (prefersReducedMotion) {
    return (
      <div className="bg-pine text-alabaster py-4 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster/90">
          {items.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brass-light" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    )
  }

  const repeated = [...items, ...items]

  return (
    <div
      className="bg-pine text-alabaster py-4 border-y border-white/10 overflow-hidden select-none"
      aria-label="Key guarantees"
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 34 }}
        className="flex w-max items-center gap-10 pr-10"
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-alabaster/90 whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass-light shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

