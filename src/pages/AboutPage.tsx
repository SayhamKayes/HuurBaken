import { MapPin, Phone } from 'lucide-react'
import aboutInterior from '../assets/about-interior.jpg'
import { Reveal } from '../components/common/Reveal'
import { LeadFormSection } from '../components/sections/LeadFormSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../hooks/useLanguage'

export function AboutPage() {
  const { language, t } = useLanguage()

  useDocumentTitle(t.meta.aboutTitle)

  return (
    <>
      {/* Editorial Hero */}
      <section className="bg-alabaster bg-architectural-grid pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                {t.about.eyebrow}
              </p>
              <h1
                id="main-content"
                tabIndex={-1}
                className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-pine leading-[1.08] focus:outline-none"
              >
                {t.about.title}
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed">{t.about.subtitle}</p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-stone-border bg-pine shadow-xl aspect-[4/3]">
                <img
                  src={aboutInterior}
                  alt={
                    language === 'nl'
                      ? 'Het kantoor van Huurbaken in Duitsland met klassieke eiken vloer en hoge ramen'
                      : 'Huurbaken German acquisition office library with oak parquet and tall arched windows'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story + Values */}
      <section className="py-16 sm:py-24 bg-white border-y border-stone-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-pine leading-snug">
                {t.about.storyHeading}
              </h2>
              <div className="editorial-rule w-32" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 space-y-5 text-base text-muted leading-relaxed">
              {t.about.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </Reveal>
          </div>

          <div className="mt-16 pt-14 border-t border-stone-border">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                {t.about.valuesHeading}
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.about.values.map((val, idx) => (
                <Reveal key={val.title} delay={idx * 0.07}>
                  <div className="h-full rounded-2xl border border-stone-border bg-alabaster p-6 space-y-2.5">
                    <span className="font-display text-2xl font-semibold text-brass">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-pine">{val.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{val.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Offices */}
          <div className="mt-16 pt-14 border-t border-stone-border">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                {t.about.officesHeading}
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.about.offices.map((office) => (
                <div
                  key={office.city}
                  className="rounded-2xl border border-stone-border bg-parchment/60 p-7 space-y-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                    {office.role}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-pine">{office.city}</h3>
                  <p className="flex items-start gap-2.5 text-sm text-muted">
                    <MapPin className="h-4 w-4 text-brass mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-sm font-medium text-pine">
                    <Phone className="h-4 w-4 text-brass shrink-0" aria-hidden="true" />
                    <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="hover:text-brass">
                      {office.phone}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LeadFormSection />
    </>
  )
}

