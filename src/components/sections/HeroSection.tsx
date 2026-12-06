import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ShieldCheck } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import heroBuilding from '../../assets/hero-building.jpg'
import { useLanguage } from '../../hooks/useLanguage'
import type { SiteOverviewDTO } from '../../services/api'
import { AnimatedCounter } from '../common/AnimatedCounter'

interface HeroSectionProps {
  metrics: SiteOverviewDTO['metrics']
}

export function HeroSection({ metrics }: HeroSectionProps) {
  const { t, language } = useLanguage()
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  const scrollToForm = () => {
    const el = document.getElementById('owner-inquiry')
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-alabaster bg-architectural-grid pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Subtle warm radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-brass/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial left column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-brass/35 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-pine shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-brass" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              id="main-content"
              tabIndex={-1}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold leading-[1.06] text-pine focus:outline-none"
            >
              {t.hero.headlineStart}
              <em className="italic font-medium text-brass">{t.hero.headlineItalic}</em>
              {t.hero.headlineEnd}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-muted leading-relaxed max-w-xl"
            >
              {t.hero.subheadline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-pine px-7 py-4 text-sm sm:text-base font-semibold text-alabaster shadow-md hover:bg-pine-light hover:shadow-lg transition-all cursor-pointer min-h-[52px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-brass-light transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <Link
                to="/process"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pine/20 bg-white/90 px-6 py-4 text-sm sm:text-base font-medium text-pine hover:border-pine/50 hover:bg-parchment/70 transition-all min-h-[52px]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-brass" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="flex items-center gap-2.5 text-xs sm:text-sm text-muted pt-1"
            >
              <ShieldCheck className="h-4 w-4 text-brass shrink-0" aria-hidden="true" />
              <span>{t.hero.trustLine}</span>
            </motion.p>
          </div>

          {/* Architectural hero visual right column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Decorative architectural brass offset frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 rounded-[2rem] border border-brass/30 pointer-events-none"
            />

            <div className="relative overflow-hidden rounded-3xl bg-pine shadow-[0_24px_60px_rgba(15,45,78,0.22)] aspect-[4/3] sm:aspect-[16/11]">
              <motion.img
                src={heroBuilding}
                alt={
                  language === 'nl'
                    ? 'Karakteristiek Duits Altbau-woonpand in warm namiddaglicht'
                    : 'Restored classic German Altbau residential building in warm afternoon light'
                }
                style={prefersReducedMotion ? undefined : { y: imageY }}
                className="h-[110%] w-full object-cover object-center -mt-[4%]"
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-pine/65 via-pine/10 to-transparent"
              />

              {/* Floating equity & tenant certainty card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl border border-white/25 bg-alabaster/95 backdrop-blur-md p-4 sm:p-5 shadow-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                      {t.hero.cardTag}
                    </p>
                    <p className="font-display text-xl font-semibold text-pine mt-0.5">
                      {t.hero.cardTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-muted mt-1 max-w-md">
                      {t.hero.cardSubtitle}
                    </p>
                  </div>
                  <div className="sm:text-right sm:border-l sm:border-stone-border sm:pl-5 shrink-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                      {t.hero.cardStatLabel}
                    </p>
                    <p className="font-display text-2xl font-semibold text-pine tabular-nums">
                      {t.hero.cardStatValue}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Institutional Metrics Bar */}
        <div className="mt-14 sm:mt-20 rounded-2xl border border-stone-border bg-white/85 backdrop-blur-sm p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                <AnimatedCounter value={metrics.acquired_volume_millions} prefix="€" suffix="M+" />
              </p>
              <p className="text-xs sm:text-sm text-muted">{t.hero.metrics.volumeLabel}</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                <AnimatedCounter value={metrics.response_hours} suffix={language === 'nl' ? ' uur' : ' hrs'} />
              </p>
              <p className="text-xs sm:text-sm text-muted">{t.hero.metrics.responseLabel}</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-semibold text-brass">
                <AnimatedCounter value={metrics.broker_commission_percent} suffix="%" />
              </p>
              <p className="text-xs sm:text-sm text-muted">{t.hero.metrics.commissionLabel}</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                <AnimatedCounter
                  value={metrics.avg_closing_days}
                  suffix={language === 'nl' ? ' dagen' : ' days'}
                />
              </p>
              <p className="text-xs sm:text-sm text-muted">{t.hero.metrics.closingLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

