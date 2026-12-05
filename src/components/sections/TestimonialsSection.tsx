import { Quote } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import type { TestimonialDTO } from '../../services/api'
import { Reveal } from '../common/Reveal'

interface TestimonialsSectionProps {
  testimonials: TestimonialDTO[]
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const { language, t } = useLanguage()

  return (
    <section className="py-20 sm:py-28 bg-parchment/80 border-y border-stone-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.12]">
            {t.testimonials.title}
          </h2>
          <p className="text-base text-muted leading-relaxed">{t.testimonials.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {testimonials.map((item, idx) => {
            const quote = language === 'nl' ? item.quote_nl : item.quote_en
            const role = language === 'nl' ? item.role_nl : item.role_en
            const propSummary =
              language === 'nl' ? item.property_summary_nl : item.property_summary_en

            return (
              <Reveal key={item.id} delay={idx * 0.09} className="h-full">
                <figure className="h-full rounded-2xl border border-stone-border bg-alabaster p-7 sm:p-8 flex flex-col justify-between shadow-xs">
                  <div>
                    <Quote className="h-7 w-7 text-brass/75 mb-5" aria-hidden="true" />
                    <blockquote className="font-display text-xl sm:text-[1.35rem] leading-relaxed text-pine">
                      “{quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 pt-5 border-t border-stone-border">
                    <p className="font-semibold text-sm text-pine">{item.author_name}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {role} · {item.city}
                    </p>
                    <p className="mt-2 inline-block rounded-full bg-brass-soft px-3 py-1 text-[11px] font-semibold text-pine">
                      {propSummary}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

