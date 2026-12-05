import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './Context/LanguageContext'
import { AppRouter } from './routers/AppRouter'
import './App.css'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppRouter />
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App

