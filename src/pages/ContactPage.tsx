import { PhoneCall } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import { Reveal } from '../components/common/Reveal'
import { LeadFormSection } from '../components/sections/LeadFormSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'
import type { LayoutOutletContext } from '../Layouts/MainLayout'

export function ContactPage() {
  const { t } = useLanguage()
  const { openCallbackModal } = useOutletContext<LayoutOutletContext>()

  useDocumentTitle(t.meta.contactTitle)

  return (
    <>
      <section className="bg-pine text-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              {t.leadForm.eyebrow}
            </p>
            <h1
              id="main-content"
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl font-semibold leading-[1.08] focus:outline-none"
            >
              {t.leadForm.title}
            </h1>
            <p className="text-base sm:text-lg text-alabaster/75 leading-relaxed">
              {t.leadForm.subtitle}
            </p>
          </Reveal>

          <button
            type="button"
            onClick={openCallbackModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brass-light px-6 py-3.5 text-sm font-semibold text-pine hover:bg-alabaster transition-colors cursor-pointer shrink-0 min-h-[50px]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.callbackCta}</span>
          </button>
        </div>
      </section>

      <LeadFormSection />
    </>
  )
}

