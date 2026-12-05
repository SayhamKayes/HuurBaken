import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../common/Reveal'

interface ProcessSectionProps {
  compact?: boolean
}

export function ProcessSection({ compact = false }: ProcessSectionProps) {
  const { t } = useLanguage()

  return (
    <section className={`${compact ? 'py-16 sm:py-24' : 'py-20 sm:py-28'} bg-parchment`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {t.process.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.12]">
              {t.process.title}
            </h2>
          </div>
          <p className="text-base text-muted max-w-md leading-relaxed">{t.process.subtitle}</p>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {t.process.steps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.09} className="h-full">
              <li className="h-full rounded-2xl border border-stone-border bg-alabaster p-7 flex flex-col justify-between relative transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-pine font-display text-xl font-semibold text-brass-light">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-brass-soft px-3 py-1 text-xs font-semibold text-pine">
                      {item.timeframe}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-pine">{item.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-6 h-[2px] w-12 bg-brass/60" aria-hidden="true" />
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.18} className="mt-12">
          <div className="rounded-2xl bg-pine px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-alabaster">
            <p className="font-display text-xl sm:text-2xl font-medium">{t.process.ctaPrompt}</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brass-light px-6 py-3 text-sm font-semibold text-pine hover:bg-alabaster transition-colors shrink-0"
            >
              <span>{t.process.ctaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

