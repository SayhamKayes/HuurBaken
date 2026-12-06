import { MapPin } from 'lucide-react'
import caseHamburg from '../../assets/case-hamburg.jpg'
import caseMunich from '../../assets/case-munich.jpg'
import heroBuilding from '../../assets/hero-building.jpg'
import { useLanguage } from '../../hooks/useLanguage'
import type { AcquiredPropertyDTO } from '../../services/api'
import { Reveal } from '../common/Reveal'

const IMAGE_MAP: Record<string, string> = {
  'hero-building': heroBuilding,
  'case-hamburg': caseHamburg,
  'case-munich': caseMunich,
}

interface CaseStudiesSectionProps {
  acquisitions: AcquiredPropertyDTO[]
}

export function CaseStudiesSection({ acquisitions }: CaseStudiesSectionProps) {
  const { language, t } = useLanguage()

  return (
    <section className="py-20 sm:py-28 bg-alabaster">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {t.cases.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.12]">
              {t.cases.title}
            </h2>
          </div>
          <p className="text-base text-muted max-w-md leading-relaxed">{t.cases.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {acquisitions.map((item, idx) => {
            const title = language === 'nl' ? item.title_nl : item.title_en
            const summary = language === 'nl' ? item.summary_nl : item.summary_en
            const highlight = language === 'nl' ? item.highlight_nl : item.highlight_en
            const imgSrc = IMAGE_MAP[item.image_key] ?? caseHamburg

            return (
              <Reveal key={item.slug} delay={idx * 0.09} className="h-full">
                <article className="group h-full rounded-2xl border border-stone-border bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-[0_20px_44px_rgba(15,45,78,0.12)] transition-all duration-300">
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                      <img
                        src={imgSrc}
                        alt={`${title} — ${item.city}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-pine/90 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold text-alabaster">
                        <MapPin className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
                        <span>
                          {item.city} · {item.region}
                        </span>
                      </div>
                      <span className="absolute top-4 right-4 rounded-full bg-alabaster/95 px-3 py-1 text-xs font-semibold text-pine tabular-nums">
                        {item.year_acquired}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                        {highlight}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-pine mt-2 leading-snug">
                        {title}
                      </h3>
                      <p className="mt-3 text-sm text-muted leading-relaxed">{summary}</p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-3 border-t border-stone-border bg-parchment/45 px-6 py-4 text-xs">
                    <div>
                      <dt className="text-muted">{t.cases.unitsLabel}</dt>
                      <dd className="mt-0.5 font-semibold text-pine tabular-nums text-sm">
                        {item.units_count}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">{t.cases.areaLabel}</dt>
                      <dd className="mt-0.5 font-semibold text-pine tabular-nums text-sm">
                        {item.living_area_sqm.toLocaleString('de-DE')} m²
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted">{t.cases.closingLabel}</dt>
                      <dd className="mt-0.5 font-semibold text-pine tabular-nums text-sm">
                        {item.closing_days} {t.cases.daysUnit}
                      </dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 text-xs text-muted text-center">{t.cases.testDataNotice}</p>
      </div>
    </section>
  )
}

