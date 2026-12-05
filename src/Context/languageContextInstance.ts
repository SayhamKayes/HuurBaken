import { createContext } from 'react'
import type { Language } from '../services/api'
import type { TranslationContent } from '../services/translations'

export interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: TranslationContent
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

