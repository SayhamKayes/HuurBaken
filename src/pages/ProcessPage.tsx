import { useOutletContext } from 'react-router-dom'
import { Reveal } from '../components/common/Reveal'
import { FaqSection } from '../components/sections/FaqSection'
import { LeadFormSection } from '../components/sections/LeadFormSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { useSiteOverview } from '../hooks/useAcquisitions'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'
import type { LayoutOutletContext } from '../Layouts/MainLayout'

export function ProcessPage() {
  const { t } = useLanguage()
  const { data } = useSiteOverview()
  const { openCallbackModal } = useOutletContext<LayoutOutletContext>()

  useDocumentTitle(t.meta.processTitle)

  return (
    <>
      <section className="bg-pine text-alabaster py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              {t.process.eyebrow}
            </p>
            <h1
              id="main-content"
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl font-semibold leading-[1.08] focus:outline-none"
            >
              {t.process.title}
            </h1>
            <p className="text-base sm:text-lg text-alabaster/75 leading-relaxed">
              {t.process.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      <ProcessSection compact />
      <FaqSection faqs={data.faqs} onOpenCallback={openCallbackModal} />
      <LeadFormSection />
    </>
  )
}

