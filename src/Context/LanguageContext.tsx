import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Language } from '../services/api'
import { translations } from '../services/translations'
import { LanguageContext, type LanguageContextValue } from './languageContextInstance'

const STORAGE_KEY = 'huurbaken_language'

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'nl'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'nl' || stored === 'en') return stored
  const browserLang = window.navigator.language.toLowerCase()
  return browserLang.startsWith('nl') ? 'nl' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang)
    }
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === 'nl' ? 'en' : 'nl'
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, next)
      }
      return next
    })
  }, [])

  // Keep <html lang="..."> strictly synchronized for accessibility & device translation
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
    }),
    [language, setLanguage, toggleLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
