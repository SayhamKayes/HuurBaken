import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { LanguageSwitch } from '../common/LanguageSwitch'
import { Logo } from '../common/Logo'

interface FooterProps {
  onOpenCallback: () => void
}

export function Footer({ onOpenCallback }: FooterProps) {
  const { t } = useLanguage()

  return (
    <footer className="bg-pine text-alabaster border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <Logo variant="light" />
            <p className="text-sm text-alabaster/75 max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="pt-1">
              <LanguageSwitch idSuffix="footer" variant="inverted" />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
              {t.footer.navigationTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-alabaster/80">
              <li>
                <Link to="/" className="hover:text-brass-light transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-brass-light transition-colors">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link to="/criteria" className="hover:text-brass-light transition-colors">
                  {t.nav.criteria}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brass-light transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brass-light transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct desk */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
              {t.footer.acquisitionsTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-alabaster/80">
              <li>
                <Link to="/contact" className="hover:text-brass-light transition-colors">
                  {t.nav.primaryCta}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="hover:text-brass-light transition-colors cursor-pointer text-left"
                >
                  {t.nav.callbackCta}
                </button>
              </li>
              <li>
                <Link to="/legal" className="hover:text-brass-light transition-colors">
                  {t.footer.legalLink}
                </Link>
              </li>
              <li>
                <Link to="/legal#privacy" className="hover:text-brass-light transition-colors">
                  {t.footer.privacyLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brass-light">
              {t.footer.contactTitle}
            </h2>
            <ul className="space-y-3 text-sm text-alabaster/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brass-light mt-1 shrink-0" aria-hidden="true" />
                <span>
                  Königsallee 60F, 40212 Düsseldorf
                  <br />
                  Neuer Wall 42, 20354 Hamburg
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brass-light shrink-0" aria-hidden="true" />
                <a href="tel:+492118904210" className="hover:text-brass-light transition-colors">
                  +49 211 890 4210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brass-light shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${t.leadForm.directDeskEmail}`}
                  className="hover:text-brass-light transition-colors"
                >
                  {t.leadForm.directDeskEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-alabaster/60">
          <p>{t.footer.copyright}</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-alabaster/75">
            <span className="h-1.5 w-1.5 rounded-full bg-brass-light" aria-hidden="true" />
            {t.footer.testBanner}
          </p>
        </div>
      </div>
    </footer>
  )
}

