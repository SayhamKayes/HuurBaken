import { PhoneCall } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import type { FAQItemDTO } from '../../services/api'
import { Reveal } from '../common/Reveal'

interface FaqSectionProps {
  faqs: FAQItemDTO[]
  onOpenCallback: () => void
}

export function FaqSection({ faqs, onOpenCallback }: FaqSectionProps) {
  const { language, t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const [allExpanded, setAllExpanded] = useState(false)

  const syncExpandedState = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const items = Array.from(container.querySelectorAll('details'))
    setAllExpanded(items.length > 0 && items.every((el) => el.open))
  }, [])

  const handleToggleAll = () => {
    const container = containerRef.current
    if (!container) return
    const nextOpen = !allExpanded
    for (const details of container.querySelectorAll('details')) {
      details.open = nextOpen
    }
    setAllExpanded(nextOpen)
  }

  return (
    <section className="py-20 sm:py-28 bg-alabaster" aria-labelledby="faq-section-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {t.faq.eyebrow}
            </p>
            <h2
              id="faq-section-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.12]"
            >
              {t.faq.title}
            </h2>
            <p className="text-base text-muted leading-relaxed">{t.faq.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            aria-expanded={allExpanded}
            className="self-start sm:self-end rounded-full border border-stone-border bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-pine hover:border-pine/40 hover:bg-parchment transition-colors cursor-pointer min-h-[40px]"
          >
            {allExpanded ? t.faq.collapseAll : t.faq.expandAll}
          </button>
        </Reveal>

        {/* Native <details> accordion — no headings nested inside <summary> per accessibility guidance */}
        <div
          ref={containerRef}
          className="hb-accordion mt-12 border-t border-stone-border"
        >
          {faqs.map((item, idx) => {
            const question = language === 'nl' ? item.question_nl : item.question_en
            const answer = language === 'nl' ? item.answer_nl : item.answer_en
            return (
              <details
                key={item.id}
                open={idx === 0}
                onToggle={syncExpandedState}
              >
                <summary className="text-base sm:text-lg text-pine hover:text-brass transition-colors">
                  <span>{question}</span>
                </summary>
                <div className="pb-6 pl-7 pr-2 text-sm sm:text-base text-muted leading-relaxed">
                  <p>{answer}</p>
                </div>
              </details>
            )
          })}
        </div>

        <Reveal delay={0.12} className="mt-10">
          <div className="rounded-2xl border border-stone-border bg-parchment/70 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base font-medium text-pine">{t.faq.stillQuestions}</p>
            <button
              type="button"
              onClick={onOpenCallback}
              className="inline-flex items-center gap-2 rounded-full bg-pine px-5 py-3 text-sm font-semibold text-alabaster hover:bg-pine-light transition-colors cursor-pointer shrink-0 min-h-[48px]"
            >
              <PhoneCall className="h-4 w-4 text-brass-light" aria-hidden="true" />
              <span>{t.faq.directCallCta}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

