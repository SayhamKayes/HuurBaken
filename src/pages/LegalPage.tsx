import { Shield } from 'lucide-react'
import { Reveal } from '../components/common/Reveal'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'

export function LegalPage() {
  const { t } = useLanguage()

  useDocumentTitle(t.meta.legalTitle)

  return (
    <section className="py-16 sm:py-24 bg-alabaster">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            {t.legal.eyebrow}
          </p>
          <h1
            id="main-content"
            tabIndex={-1}
            className="font-display text-4xl sm:text-5xl font-semibold text-pine leading-[1.1] focus:outline-none"
          >
            {t.legal.title}
          </h1>
          <p className="text-base text-muted leading-relaxed">{t.legal.subtitle}</p>
        </Reveal>

        <div className="rounded-3xl border border-stone-border bg-white p-7 sm:p-10 space-y-10 shadow-xs">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-pine">
              {t.legal.impressumTitle}
            </h2>
            <ul className="space-y-2 text-sm sm:text-base text-muted">
              {t.legal.impressumLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div id="privacy" className="pt-8 border-t border-stone-border space-y-4 scroll-mt-24">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-pine">
              {t.legal.privacyTitle}
            </h2>
            {t.legal.privacyParagraphs.map((para) => (
              <p key={para} className="text-sm sm:text-base text-muted leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-brass/35 bg-brass-soft/55 p-6 flex items-start gap-3.5">
            <Shield className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-pine">
                {t.legal.disclaimerTitle}
              </h2>
              <p className="text-sm text-pine/85 leading-relaxed">{t.legal.disclaimerBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

