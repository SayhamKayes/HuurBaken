import { Check, Minus } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../common/Reveal'

export function WhyHuurbakenSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 sm:py-28 bg-alabaster">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            {t.why.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.12]">
            {t.why.title}
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">{t.why.subtitle}</p>
        </Reveal>

        {/* Four editorial pillars */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.why.pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 0.08}>
              <article className="group h-full rounded-2xl border border-stone-border bg-white p-7 sm:p-9 transition-all duration-300 hover:border-brass/60 hover:shadow-[0_18px_40px_rgba(20,38,32,0.08)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-3xl font-semibold text-brass">
                      {pillar.number}
                    </span>
                    <span className="h-px flex-1 bg-stone-border group-hover:bg-brass/50 transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-pine mt-5">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-6 pt-5 border-t border-parchment text-xs font-semibold uppercase tracking-[0.14em] text-pine/80">
                  {pillar.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Accessible comparison table */}
        <Reveal delay={0.12} className="mt-16">
          <div className="rounded-3xl border border-stone-border bg-parchment/70 p-6 sm:p-10 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption className="text-left font-display text-2xl sm:text-3xl font-semibold text-pine mb-6">
                {t.why.comparison.title}
              </caption>
              <thead>
                <tr className="border-b border-stone-border text-xs uppercase tracking-[0.16em]">
                  <th scope="col" className="py-3.5 pr-4 font-semibold text-muted w-1/4">
                    &nbsp;
                  </th>
                  <th scope="col" className="py-3.5 px-4 font-semibold text-muted w-[36%]">
                    {t.why.comparison.traditionalLabel}
                  </th>
                  <th scope="col" className="py-3.5 pl-4 font-semibold text-pine w-[39%]">
                    <span className="inline-flex items-center gap-2 rounded-full bg-pine px-3.5 py-1 text-alabaster">
                      {t.why.comparison.huurbakenLabel}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-border/80 text-sm sm:text-base">
                {t.why.comparison.rows.map((row) => (
                  <tr key={row.topic} className="align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold text-pine">
                      {row.topic}
                    </th>
                    <td className="py-4 px-4 text-muted">
                      <span className="inline-flex items-start gap-2">
                        <Minus className="h-4 w-4 text-muted/60 mt-1 shrink-0" aria-hidden="true" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                    <td className="py-4 pl-4 font-medium text-pine">
                      <span className="inline-flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-pine text-brass-light shrink-0">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{row.huurbaken}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

