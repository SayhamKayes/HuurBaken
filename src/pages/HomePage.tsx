import { useOutletContext } from 'react-router-dom'
import { AcquisitionCriteriaSection } from '../components/sections/AcquisitionCriteriaSection'
import { CaseStudiesSection } from '../components/sections/CaseStudiesSection'
import { FaqSection } from '../components/sections/FaqSection'
import { HeroSection } from '../components/sections/HeroSection'
import { LeadFormSection } from '../components/sections/LeadFormSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { TrustMarquee } from '../components/sections/TrustMarquee'
import { WhyHuurbakenSection } from '../components/sections/WhyHuurbakenSection'
import { useSiteOverview } from '../hooks/useAcquisitions'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'
import type { LayoutOutletContext } from '../Layouts/MainLayout'

export function HomePage() {
  const { t } = useLanguage()
  const { data } = useSiteOverview()
  const { openCallbackModal } = useOutletContext<LayoutOutletContext>()

  useDocumentTitle(t.meta.homeTitle)

  return (
    <>
      <HeroSection metrics={data.metrics} />
      <TrustMarquee />
      <WhyHuurbakenSection />
      <ProcessSection />
      <AcquisitionCriteriaSection />
      <CaseStudiesSection acquisitions={data.acquisitions} />
      <TestimonialsSection testimonials={data.testimonials} />
      <FaqSection faqs={data.faqs} onOpenCallback={openCallbackModal} />
      <LeadFormSection />
    </>
  )
}

