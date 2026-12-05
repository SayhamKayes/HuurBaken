import { motion } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'
import type { Language } from '../../services/api'

interface LanguageSwitchProps {
  idSuffix?: string
  variant?: 'default' | 'inverted'
}

const LANGUAGES: Array<{ code: Language; label: string; fullName: string }> = [
  { code: 'nl', label: 'NL', fullName: 'Nederlands' },
  { code: 'en', label: 'EN', fullName: 'English' },
]

export function LanguageSwitch({ idSuffix = 'header', variant = 'default' }: LanguageSwitchProps) {
  const { language, setLanguage, t } = useLanguage()
  const isInverted = variant === 'inverted'

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full p-1 border ${
        isInverted
          ? 'bg-pine-deep/70 border-white/15'
          : 'bg-parchment border-stone-border'
      }`}
    >
      {LANGUAGES.map((item) => {
        const isActive = language === item.code
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLanguage(item.code)}
            aria-pressed={isActive}
            aria-label={`${item.label} — ${item.fullName}`}
            className={`relative px-3 py-1.5 text-xs font-semibold tracking-[0.12em] rounded-full transition-colors cursor-pointer min-w-[40px] min-h-[32px] ${
              isActive
                ? isInverted
                  ? 'text-pine'
                  : 'text-alabaster'
                : isInverted
                  ? 'text-alabaster/75 hover:text-alabaster'
                  : 'text-muted hover:text-pine'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${idSuffix}`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-full ${
                  isInverted ? 'bg-brass-light' : 'bg-pine'
                }`}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

