import { ArrowUpRight, Building2, CheckCircle2, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../common/Reveal'

export function AcquisitionCriteriaSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 sm:py-28 bg-pine text-alabaster relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brass/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              {t.criteria.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.12]">
              {t.criteria.title}
            </h2>
            <p className="text-base text-alabaster/75 leading-relaxed">{t.criteria.subtitle}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brass-light/35 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-brass-light self-start lg:self-end">
            <Building2 className="h-4 w-4" aria-hidden="true" />
            {t.criteria.badge}
          </span>
        </Reveal>

        {/* Asset classes */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.criteria.propertyTypes.map((type, idx) => (
            <Reveal key={type.name} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-white/12 bg-pine-light/65 p-7 backdrop-blur-xs hover:border-brass-light/50 transition-colors">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-light">
                  {type.range}
                </p>
                <h3 className="font-display text-2xl font-semibold mt-2 text-alabaster">
                  {type.name}
                </h3>
                <p className="mt-3 text-sm text-alabaster/75 leading-relaxed">{type.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Regions + Condition split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-alabaster flex items-center gap-2.5">
                <MapPin className="h-5 w-5 text-brass-light" aria-hidden="true" />
                {t.criteria.regionsTitle}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-alabaster/80">
                {t.criteria.regions.map((region) => (
                  <li key={region} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass-light mt-2 shrink-0" aria-hidden="true" />
                    <span>{region}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-alabaster flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-brass-light" aria-hidden="true" />
                  {t.criteria.conditionsTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-alabaster/80">
                  {t.criteria.conditions.map((cond) => (
                    <li key={cond} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brass-light mt-2 shrink-0" aria-hidden="true" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-alabaster/70 max-w-xs">{t.criteria.downloadNote}</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brass-light px-5 py-3 text-sm font-semibold text-pine hover:bg-alabaster transition-colors shrink-0"
                >
                  <span>{t.criteria.ctaButton}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

