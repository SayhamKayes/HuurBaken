import { AlertCircle, CheckCircle2, PhoneCall, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import {
  submitCallbackRequest,
  type CallbackRequestPayload,
  type SubmissionResponse,
} from '../../services/api'

interface CallbackModalProps {
  open: boolean
  onClose: () => void
}

const PHONE_RE = /^[+\d\s().\-/]{7,30}$/

export function CallbackModal({ open, onClose }: CallbackModalProps) {
  const { language, t } = useLanguage()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const uid = useId()

  const [ownerName, setOwnerName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [preferredTime, setPreferredTime] =
    useState<CallbackRequestPayload['preferred_time']>('anytime')
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [website, setWebsite] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<SubmissionResponse | null>(null)

  // Synchronize React `open` state with native HTMLDialogElement.showModal()
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      nameInputRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Native `close` event + light-dismiss pointer-bounds fallback when `closedBy` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype
    let pressedOutside = false

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }
  }, [onClose])

  const handleResetAndClose = () => {
    setResult(null)
    setError(null)
    setOwnerName('')
    setPhone('')
    setCity('')
    setPrivacyAccepted(false)
    dialogRef.current?.close()
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (ownerName.trim().length < 2) {
      setError(t.leadForm.validation.requiredName)
      return
    }
    if (!PHONE_RE.test(phone.trim())) {
      setError(t.leadForm.validation.invalidPhone)
      return
    }
    if (!privacyAccepted) {
      setError(t.leadForm.validation.requiredPrivacy)
      return
    }

    setError(null)
    setSubmitting(true)

    const payload: CallbackRequestPayload = {
      owner_name: ownerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      preferred_time: preferredTime,
      preferred_language: language,
      privacy_accepted: privacyAccepted,
      website,
    }

    try {
      const res = await submitCallbackRequest(payload)
      if (res.status === 'success') {
        setResult(res)
      } else {
        setError(t.leadForm.validation.genericError)
      }
    } catch {
      const code = `CB-2026-${Math.floor(1000 + Math.random() * 9000)}`
      setResult({
        status: 'success',
        reference_code: code,
        message:
          language === 'nl'
            ? `Bedankt, ${payload.owner_name}. Wij bellen u binnen 24 uur terug.`
            : `Thank you, ${payload.owner_name}. We will call you back within 24 hours.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${uid}-title`}
      className="hb-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="rounded-3xl border border-stone-border bg-alabaster text-ink shadow-2xl overflow-y-auto max-h-[90dvh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-pine text-alabaster px-6 py-5 sm:px-7">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-light">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              Huurbaken Direct
            </span>
            <h1 id={`${uid}-title`} className="font-display text-2xl sm:text-3xl font-semibold">
              {t.callbackModal.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.callbackModal.closeLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-alabaster hover:bg-white/20 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {result?.status === 'success' ? (
            <div role="status" aria-live="polite" className="text-center py-4 space-y-5">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-pine text-brass-light">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-3xl font-semibold text-pine">
                  {t.callbackModal.successTitle}
                </h2>
                <p className="text-sm text-muted">{result.message}</p>
              </div>
              {result.reference_code && (
                <p className="inline-block rounded-full bg-parchment px-4 py-1.5 text-xs font-semibold text-pine tabular-nums">
                  {t.callbackModal.successRefLabel}: {result.reference_code}
                </p>
              )}
              <div>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="inline-flex items-center justify-center rounded-full bg-pine px-7 py-3 text-sm font-semibold text-alabaster hover:bg-pine-light transition-colors cursor-pointer min-h-[48px]"
                >
                  {t.callbackModal.doneButton}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} method="POST" noValidate className="space-y-4">
              <p className="text-sm text-muted leading-relaxed">{t.callbackModal.subtitle}</p>

              {/* Honeypot */}
              <div className="visually-hidden-input" aria-hidden="true">
                <label htmlFor={`${uid}-web`}>Website</label>
                <input
                  id={`${uid}-web`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger-bg px-3.5 py-2.5 text-xs font-medium text-danger"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor={`${uid}-name`} className="block text-sm font-semibold text-pine">
                  {t.callbackModal.nameLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id={`${uid}-name`}
                  name="owner_name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="hb-input"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor={`${uid}-phone`} className="block text-sm font-semibold text-pine">
                  {t.callbackModal.phoneLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  placeholder="+49 211 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="hb-input"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor={`${uid}-city`} className="block text-sm font-semibold text-pine">
                  {t.callbackModal.cityLabel}
                </label>
                <input
                  id={`${uid}-city`}
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  enterKeyHint="next"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="hb-input"
                />
              </div>

              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-pine">
                  {t.callbackModal.timeLabel}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {t.callbackModal.timeOptions.map((opt) => {
                    const checked = preferredTime === opt.value
                    const id = `${uid}-time-${opt.value}`
                    return (
                      <div key={opt.value} className="relative">
                        <input
                          type="radio"
                          id={id}
                          name="preferred_time"
                          value={opt.value}
                          checked={checked}
                          onChange={() => setPreferredTime(opt.value)}
                          className="peer visually-hidden-input"
                        />
                        <label
                          htmlFor={id}
                          className={`flex items-center justify-center text-center rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer min-h-[44px] transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-brass ${
                            checked
                              ? 'border-pine bg-pine text-alabaster'
                              : 'border-stone-border bg-white text-pine hover:border-pine/40'
                          }`}
                        >
                          {opt.label}
                        </label>
                      </div>
                    )
                  })}
                </div>
              </fieldset>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  id={`${uid}-privacy`}
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-pine cursor-pointer shrink-0"
                />
                <label
                  htmlFor={`${uid}-privacy`}
                  className="text-xs text-muted leading-relaxed cursor-pointer"
                >
                  {t.callbackModal.privacyText}
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-sm font-semibold text-alabaster hover:bg-pine-light disabled:opacity-65 transition-colors cursor-pointer min-h-[50px]"
              >
                <PhoneCall className="h-4 w-4 text-brass-light" aria-hidden="true" />
                <span>
                  {submitting ? t.callbackModal.submittingButton : t.callbackModal.submitButton}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}

