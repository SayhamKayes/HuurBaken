import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { CallbackModal } from '../components/sections/CallbackModal'

export interface LayoutOutletContext {
  openCallbackModal: () => void
}

export function MainLayout() {
  const [callbackOpen, setCallbackOpen] = useState(false)
  const { pathname, hash } = useLocation()

  const openCallbackModal = useCallback(() => setCallbackOpen(true), [])
  const closeCallbackModal = useCallback(() => setCallbackOpen(false), [])

  // Smoothly scroll to top on route navigation, or to hash target when present
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="min-h-dvh flex flex-col bg-alabaster text-ink">
      <Navbar onOpenCallback={openCallbackModal} />
      <main className="flex-1">
        <Outlet context={{ openCallbackModal } satisfies LayoutOutletContext} />
      </main>
      <Footer onOpenCallback={openCallbackModal} />
      <CallbackModal open={callbackOpen} onClose={closeCallbackModal} />
    </div>
  )
}

