import { Reveal } from '../components/common/Reveal'
import { AcquisitionCriteriaSection } from '../components/sections/AcquisitionCriteriaSection'
import { CaseStudiesSection } from '../components/sections/CaseStudiesSection'
import { LeadFormSection } from '../components/sections/LeadFormSection'
import { useSiteOverview } from '../hooks/useAcquisitions'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'

export function CriteriaPage() {
  const { t } = useLanguage()
  const { data } = useSiteOverview()

  useDocumentTitle(t.meta.criteriaTitle)

  return (
    <>
      <section className="bg-alabaster bg-architectural-grid pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              {t.criteria.eyebrow}
            </p>
            <h1
              id="main-content"
              tabIndex={-1}
              className="font-display text-4xl sm:text-6xl font-semibold text-pine leading-[1.08] focus:outline-none"
            >
              {t.criteria.title}
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">{t.criteria.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <AcquisitionCriteriaSection />
      <CaseStudiesSection acquisitions={data.acquisitions} />
      <LeadFormSection />
    </>
  )
}

