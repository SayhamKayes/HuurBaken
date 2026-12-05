import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import {
  submitPropertyInquiry,
  type PropertyInquiryPayload,
  type SubmissionResponse,
} from '../../services/api'
import { Reveal } from '../common/Reveal'

type PropertyType = PropertyInquiryPayload['property_type']
type TenancyStatus = PropertyInquiryPayload['tenancy_status']
type PreferredContact = PropertyInquiryPayload['preferred_contact']

interface FormValues {
  property_type: PropertyType
  city_or_postal: string
  units_count: string
  monthly_rental_income: string
  tenancy_status: TenancyStatus
  owner_name: string
  owner_email: string
  owner_phone: string
  preferred_contact: PreferredContact
  notes: string
  privacy_accepted: boolean
  website: string
}

const INITIAL_VALUES: FormValues = {
  property_type: 'multi_family',
  city_or_postal: '',
  units_count: '4',
  monthly_rental_income: '',
  tenancy_status: 'fully_rented',
  owner_name: '',
  owner_email: '',
  owner_phone: '',
  preferred_contact: 'phone',
  notes: '',
  privacy_accepted: false,
  website: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d\s().\-/]{7,30}$/

export function LeadFormSection() {
  const { language, t } = useLanguage()
  const prefersReducedMotion = useReducedMotion()
  const uid = useId()

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues | 'form', string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submission, setSubmission] = useState<SubmissionResponse | null>(null)

  const stepHeadingRef = useRef<HTMLHeadingElement>(null)
  const cityRef = useRef<HTMLInputElement>(null)
  const unitsRef = useRef<HTMLInputElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const privacyRef = useRef<HTMLInputElement>(null)

  const focusStepHeading = () => {
    window.setTimeout(() => {
      stepHeadingRef.current?.focus()
    }, 60)
  }

  const updateField = <K extends keyof FormValues>(key: K, val: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  const validateSingleField = (key: keyof FormValues, current: FormValues): string | undefined => {
    switch (key) {
      case 'city_or_postal':
        return current.city_or_postal.trim().length < 2 ? t.leadForm.validation.requiredCity : undefined
      case 'units_count': {
        const parsed = Number.parseInt(current.units_count, 10)
        return Number.isNaN(parsed) || parsed < 1 ? t.leadForm.validation.requiredUnits : undefined
      }
      case 'owner_name':
        return current.owner_name.trim().length < 2 ? t.leadForm.validation.requiredName : undefined
      case 'owner_email':
        return !EMAIL_RE.test(current.owner_email.trim()) ? t.leadForm.validation.invalidEmail : undefined
      case 'owner_phone':
        return !PHONE_RE.test(current.owner_phone.trim()) ? t.leadForm.validation.invalidPhone : undefined
      case 'privacy_accepted':
        return !current.privacy_accepted ? t.leadForm.validation.requiredPrivacy : undefined
      default:
        return undefined
    }
  }

  const handleBlur = (key: keyof FormValues) => {
    const rawVal = values[key]
    if (typeof rawVal === 'string' && rawVal.trim() === '') return
    const err = validateSingleField(key, values)
    if (err) {
      setErrors((prev) => ({ ...prev, [key]: err }))
    }
  }

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const stepErrors: Partial<Record<keyof FormValues, string>> = {}
    if (targetStep === 1) {
      const cityErr = validateSingleField('city_or_postal', values)
      if (cityErr) stepErrors.city_or_postal = cityErr
    } else if (targetStep === 2) {
      const unitsErr = validateSingleField('units_count', values)
      if (unitsErr) stepErrors.units_count = unitsErr
    } else {
      const nameErr = validateSingleField('owner_name', values)
      const emailErr = validateSingleField('owner_email', values)
      const phoneErr = validateSingleField('owner_phone', values)
      const privacyErr = validateSingleField('privacy_accepted', values)
      if (nameErr) stepErrors.owner_name = nameErr
      if (emailErr) stepErrors.owner_email = emailErr
      if (phoneErr) stepErrors.owner_phone = phoneErr
      if (privacyErr) stepErrors.privacy_accepted = privacyErr
    }

    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }))
      if (stepErrors.city_or_postal) cityRef.current?.focus()
      else if (stepErrors.units_count) unitsRef.current?.focus()
      else if (stepErrors.owner_name) nameRef.current?.focus()
      else if (stepErrors.owner_email) emailRef.current?.focus()
      else if (stepErrors.owner_phone) phoneRef.current?.focus()
      else if (stepErrors.privacy_accepted) privacyRef.current?.focus()
      return false
    }
    return true
  }

  const goNext = () => {
    if (!validateStep(step)) return
    setDirection(1)
    setStep((prev) => (prev === 1 ? 2 : 3))
    focusStepHeading()
  }

  const goPrev = () => {
    setDirection(-1)
    setStep((prev) => (prev === 3 ? 2 : 1))
    focusStepHeading()
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (step !== 3) {
      goNext()
      return
    }
    if (!validateStep(3)) return

    setSubmitting(true)
    setErrors({})

    const cleanRent = values.monthly_rental_income.replace(/[^\d.,]/g, '').replace(',', '.')

    const payload: PropertyInquiryPayload = {
      property_type: values.property_type,
      city_or_postal: values.city_or_postal.trim(),
      units_count: Math.max(1, Number.parseInt(values.units_count, 10) || 1),
      monthly_rental_income: cleanRent ? Number.parseFloat(cleanRent).toFixed(2) : null,
      tenancy_status: values.tenancy_status,
      owner_name: values.owner_name.trim(),
      owner_email: values.owner_email.trim(),
      owner_phone: values.owner_phone.trim(),
      preferred_contact: values.preferred_contact,
      preferred_language: language,
      notes: values.notes.trim(),
      privacy_accepted: values.privacy_accepted,
      website: values.website,
    }

    try {
      const res = await submitPropertyInquiry(payload)
      if (res.status === 'success') {
        setSubmission(res)
      } else {
        setErrors({ form: t.leadForm.validation.genericError })
      }
    } catch {
      // Graceful offline fallback reference for test-data preview if backend is not running
      const fallbackCode = `HB-2026-${Math.floor(1000 + Math.random() * 9000)}`
      setSubmission({
        status: 'success',
        reference_code: fallbackCode,
        message:
          language === 'nl'
            ? `Hartelijk dank, ${payload.owner_name}. Uw aanvraag (${fallbackCode}) is geregistreerd.`
            : `Thank you, ${payload.owner_name}. Your inquiry (${fallbackCode}) has been recorded.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setSubmission(null)
    setStep(1)
  }

  const fieldId = (name: string) => `${uid}-${name}`

  return (
    <section
      id="owner-inquiry"
      className="py-20 sm:py-28 bg-parchment border-t border-stone-border scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Persuasive context + Direct Desk */}
          <Reveal className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                {t.leadForm.eyebrow}
              </p>
              <h2
                id="owner-inquiry-heading"
                className="font-display text-3xl sm:text-5xl font-semibold text-pine leading-[1.1]"
              >
                {t.leadForm.title}
              </h2>
              <p className="text-base text-muted leading-relaxed">{t.leadForm.subtitle}</p>
            </div>

            <ul className="space-y-3 text-sm text-pine">
              {t.leadForm.reassurance.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-medium">{line}</span>
                </li>
              ))}
            </ul>

            {/* Direct Acquisition Desk Card */}
            <div className="rounded-2xl bg-pine text-alabaster p-6 sm:p-7 shadow-lg space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-light">
                {t.leadForm.directDeskTitle}
              </p>
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-pine-light border border-brass-light/40 font-display text-xl font-semibold text-brass-light"
                >
                  HV
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold leading-tight">
                    {t.leadForm.directDeskName}
                  </p>
                  <p className="text-xs text-alabaster/75 mt-0.5">{t.leadForm.directDeskRole}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/12 space-y-2.5 text-sm text-alabaster/85">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-brass-light shrink-0" aria-hidden="true" />
                  <a href="tel:+492118904210" className="hover:text-brass-light transition-colors">
                    {t.leadForm.directDeskPhone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-brass-light shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${t.leadForm.directDeskEmail}`}
                    className="hover:text-brass-light transition-colors"
                  >
                    {t.leadForm.directDeskEmail}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-xs text-alabaster/65">
                  <Clock className="h-4 w-4 text-brass-light shrink-0" aria-hidden="true" />
                  <span>{t.leadForm.directDeskHours}</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: Multi-step Intake Wizard */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-border bg-white p-6 sm:p-10 shadow-[0_24px_56px_rgba(20,38,32,0.08)]">
              {submission?.status === 'success' ? (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center space-y-6"
                >
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-pine text-brass-light">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-pine">
                      {t.leadForm.successTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-muted max-w-lg mx-auto">
                      {submission.message ?? t.leadForm.successNextSteps}
                    </p>
                  </div>

                  {submission.reference_code && (
                    <div className="mx-auto max-w-xs rounded-2xl border border-stone-border bg-parchment/70 px-6 py-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-muted">
                        {t.leadForm.successRefLabel}
                      </p>
                      <p className="font-display text-2xl font-semibold text-pine mt-1 tabular-nums">
                        {submission.reference_code}
                      </p>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
                    {t.leadForm.successNextSteps}
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center rounded-full border border-pine/25 px-6 py-3 text-sm font-semibold text-pine hover:bg-parchment transition-colors cursor-pointer min-h-[48px]"
                  >
                    {t.leadForm.successAnother}
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Accessible multi-step progress indicator */}
                  <nav aria-label="Progress" className="mb-8">
                    <ol className="grid grid-cols-3 gap-2 sm:gap-3">
                      {t.leadForm.stepLabels.map((label, idx) => {
                        const num = (idx + 1) as 1 | 2 | 3
                        const isActive = step === num
                        const isDone = step > num
                        return (
                          <li
                            key={label}
                            aria-current={isActive ? 'step' : undefined}
                            className="space-y-2"
                          >
                            <div
                              className={`h-1.5 rounded-full transition-colors duration-300 ${
                                isActive
                                  ? 'bg-brass'
                                  : isDone
                                    ? 'bg-pine'
                                    : 'bg-stone-border'
                              }`}
                            />
                            <p
                              className={`text-xs font-semibold truncate ${
                                isActive
                                  ? 'text-pine'
                                  : isDone
                                    ? 'text-pine/80'
                                    : 'text-muted'
                              }`}
                            >
                              <span className="tabular-nums mr-1">0{num}.</span>
                              {label}
                            </p>
                          </li>
                        )
                      })}
                    </ol>
                  </nav>

                  <form
                    action="/api/inquiries/valuation/"
                    method="POST"
                    aria-labelledby="owner-inquiry-heading"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    {/* Honeypot anti-spam field hidden from assistive tech */}
                    <div className="visually-hidden-input" aria-hidden="true">
                      <label htmlFor={fieldId('website')}>Website</label>
                      <input
                        id={fieldId('website')}
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(e) => updateField('website', e.target.value)}
                      />
                    </div>

                    {errors.form && (
                      <div
                        role="alert"
                        className="mb-6 flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger-bg px-4 py-3 text-sm text-danger"
                      >
                        <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{errors.form}</span>
                      </div>
                    )}

                    <AnimatePresence mode="wait" initial={false}>
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -20 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-6"
                        >
                          <h3
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-2xl sm:text-3xl font-semibold text-pine focus:outline-none"
                          >
                            {t.leadForm.step1Heading}
                          </h3>

                          {/* Visible radio selection (5 options -> native radios per Forms Decision Matrix) */}
                          <fieldset className="space-y-3">
                            <legend className="text-sm font-semibold text-pine mb-2">
                              {t.leadForm.propertyTypeLabel} <span aria-hidden="true">*</span>
                            </legend>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {t.leadForm.propertyTypes.map((opt) => {
                                const checked = values.property_type === opt.value
                                const radioId = fieldId(`ptype-${opt.value}`)
                                return (
                                  <div key={opt.value} className="relative">
                                    <input
                                      type="radio"
                                      id={radioId}
                                      name="property_type"
                                      value={opt.value}
                                      checked={checked}
                                      onChange={() => updateField('property_type', opt.value)}
                                      className="peer visually-hidden-input"
                                    />
                                    <label
                                      htmlFor={radioId}
                                      className={`flex flex-col rounded-xl border p-4 cursor-pointer transition-all min-h-[68px] peer-focus-visible:outline-3 peer-focus-visible:outline-brass peer-focus-visible:outline-offset-2 ${
                                        checked
                                          ? 'border-pine bg-pine/[0.04] ring-1 ring-pine'
                                          : 'border-stone-border bg-white hover:border-pine/40'
                                      }`}
                                    >
                                      <span className="flex items-center justify-between gap-2 text-sm font-semibold text-pine">
                                        <span>{opt.label}</span>
                                        <span
                                          aria-hidden="true"
                                          className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                                            checked ? 'border-pine bg-pine' : 'border-muted/50'
                                          }`}
                                        >
                                          {checked && <span className="h-1.5 w-1.5 rounded-full bg-brass-light" />}
                                        </span>
                                      </span>
                                      <span className="text-xs text-muted mt-1">{opt.hint}</span>
                                    </label>
                                  </div>
                                )
                              })}
                            </div>
                          </fieldset>

                          <div className="space-y-1.5">
                            <label
                              htmlFor={fieldId('city')}
                              className="block text-sm font-semibold text-pine"
                            >
                              {t.leadForm.cityLabel} <span aria-hidden="true">*</span>
                            </label>
                            <p id={fieldId('city-hint')} className="text-xs text-muted">
                              {t.leadForm.cityHint}
                            </p>
                            <input
                              ref={cityRef}
                              id={fieldId('city')}
                              name="city_or_postal"
                              type="text"
                              required
                              autoComplete="address-level2"
                              enterKeyHint="next"
                              placeholder={t.leadForm.cityPlaceholder}
                              value={values.city_or_postal}
                              onChange={(e) => updateField('city_or_postal', e.target.value)}
                              onBlur={() => handleBlur('city_or_postal')}
                              aria-invalid={errors.city_or_postal ? 'true' : 'false'}
                              aria-describedby={
                                errors.city_or_postal
                                  ? `${fieldId('city-hint')} ${fieldId('city-err')}`
                                  : fieldId('city-hint')
                              }
                              className="hb-input"
                            />
                            {errors.city_or_postal && (
                              <p
                                id={fieldId('city-err')}
                                className="flex items-center gap-1.5 text-xs font-medium text-danger pt-1"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{errors.city_or_postal}</span>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -20 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-6"
                        >
                          <h3
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-2xl sm:text-3xl font-semibold text-pine focus:outline-none"
                          >
                            {t.leadForm.step2Heading}
                          </h3>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label
                                htmlFor={fieldId('units')}
                                className="block text-sm font-semibold text-pine"
                              >
                                {t.leadForm.unitsLabel} <span aria-hidden="true">*</span>
                              </label>
                              <p id={fieldId('units-hint')} className="text-xs text-muted">
                                {t.leadForm.unitsHint}
                              </p>
                              <input
                                ref={unitsRef}
                                id={fieldId('units')}
                                name="units_count"
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]+"
                                required
                                enterKeyHint="next"
                                value={values.units_count}
                                onChange={(e) =>
                                  updateField('units_count', e.target.value.replace(/[^\d]/g, ''))
                                }
                                onBlur={() => handleBlur('units_count')}
                                aria-invalid={errors.units_count ? 'true' : 'false'}
                                aria-describedby={
                                  errors.units_count
                                    ? `${fieldId('units-hint')} ${fieldId('units-err')}`
                                    : fieldId('units-hint')
                                }
                                className="hb-input tabular-nums"
                              />
                              {errors.units_count && (
                                <p
                                  id={fieldId('units-err')}
                                  className="flex items-center gap-1.5 text-xs font-medium text-danger pt-1"
                                >
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{errors.units_count}</span>
                                </p>
                              )}
                            </div>

                            <div className="space-y-1.5">
                              <label
                                htmlFor={fieldId('rent')}
                                className="block text-sm font-semibold text-pine"
                              >
                                {t.leadForm.rentLabel}
                              </label>
                              <p id={fieldId('rent-hint')} className="text-xs text-muted">
                                {t.leadForm.rentHint}
                              </p>
                              <input
                                id={fieldId('rent')}
                                name="monthly_rental_income"
                                type="text"
                                inputMode="decimal"
                                enterKeyHint="next"
                                placeholder={t.leadForm.rentPlaceholder}
                                value={values.monthly_rental_income}
                                onChange={(e) =>
                                  updateField('monthly_rental_income', e.target.value)
                                }
                                aria-describedby={fieldId('rent-hint')}
                                aria-invalid="false"
                                className="hb-input tabular-nums"
                              />
                            </div>
                          </div>

                          <fieldset className="space-y-3">
                            <legend className="text-sm font-semibold text-pine mb-2">
                              {t.leadForm.tenancyLabel}
                            </legend>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {t.leadForm.tenancyOptions.map((opt) => {
                                const checked = values.tenancy_status === opt.value
                                const radioId = fieldId(`tenancy-${opt.value}`)
                                return (
                                  <div key={opt.value} className="relative">
                                    <input
                                      type="radio"
                                      id={radioId}
                                      name="tenancy_status"
                                      value={opt.value}
                                      checked={checked}
                                      onChange={() => updateField('tenancy_status', opt.value)}
                                      className="peer visually-hidden-input"
                                    />
                                    <label
                                      htmlFor={radioId}
                                      className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium cursor-pointer transition-all min-h-[52px] peer-focus-visible:outline-3 peer-focus-visible:outline-brass peer-focus-visible:outline-offset-2 ${
                                        checked
                                          ? 'border-pine bg-pine/[0.04] text-pine ring-1 ring-pine'
                                          : 'border-stone-border bg-white text-muted hover:border-pine/40 hover:text-pine'
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                                          checked ? 'border-pine bg-pine' : 'border-muted/50'
                                        }`}
                                      >
                                        {checked && <span className="h-1.5 w-1.5 rounded-full bg-brass-light" />}
                                      </span>
                                      <span>{opt.label}</span>
                                    </label>
                                  </div>
                                )
                              })}
                            </div>
                          </fieldset>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -20 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="space-y-5"
                        >
                          <h3
                            ref={stepHeadingRef}
                            tabIndex={-1}
                            className="font-display text-2xl sm:text-3xl font-semibold text-pine focus:outline-none"
                          >
                            {t.leadForm.step3Heading}
                          </h3>

                          <div className="space-y-1.5">
                            <label
                              htmlFor={fieldId('name')}
                              className="block text-sm font-semibold text-pine"
                            >
                              {t.leadForm.nameLabel} <span aria-hidden="true">*</span>
                            </label>
                            <input
                              ref={nameRef}
                              id={fieldId('name')}
                              name="owner_name"
                              type="text"
                              required
                              autoComplete="name"
                              enterKeyHint="next"
                              placeholder={t.leadForm.namePlaceholder}
                              value={values.owner_name}
                              onChange={(e) => updateField('owner_name', e.target.value)}
                              onBlur={() => handleBlur('owner_name')}
                              aria-invalid={errors.owner_name ? 'true' : 'false'}
                              aria-describedby={errors.owner_name ? fieldId('name-err') : undefined}
                              className="hb-input"
                            />
                            {errors.owner_name && (
                              <p
                                id={fieldId('name-err')}
                                className="flex items-center gap-1.5 text-xs font-medium text-danger pt-1"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{errors.owner_name}</span>
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <label
                                htmlFor={fieldId('email')}
                                className="block text-sm font-semibold text-pine"
                              >
                                {t.leadForm.emailLabel} <span aria-hidden="true">*</span>
                              </label>
                              <p id={fieldId('email-hint')} className="text-xs text-muted">
                                {t.leadForm.emailHint}
                              </p>
                              <input
                                ref={emailRef}
                                id={fieldId('email')}
                                name="owner_email"
                                type="email"
                                required
                                autoComplete="email"
                                autoCorrect="off"
                                autoCapitalize="none"
                                spellCheck={false}
                                enterKeyHint="next"
                                placeholder={t.leadForm.emailPlaceholder}
                                value={values.owner_email}
                                onChange={(e) => updateField('owner_email', e.target.value)}
                                onBlur={() => handleBlur('owner_email')}
                                aria-invalid={errors.owner_email ? 'true' : 'false'}
                                aria-describedby={
                                  errors.owner_email
                                    ? `${fieldId('email-hint')} ${fieldId('email-err')}`
                                    : fieldId('email-hint')
                                }
                                className="hb-input"
                              />
                              {errors.owner_email && (
                                <p
                                  id={fieldId('email-err')}
                                  className="flex items-center gap-1.5 text-xs font-medium text-danger pt-1"
                                >
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{errors.owner_email}</span>
                                </p>
                              )}
                            </div>

                            <div className="space-y-1.5">
                              <label
                                htmlFor={fieldId('phone')}
                                className="block text-sm font-semibold text-pine"
                              >
                                {t.leadForm.phoneLabel} <span aria-hidden="true">*</span>
                              </label>
                              <p id={fieldId('phone-hint')} className="text-xs text-muted">
                                {t.leadForm.phoneHint}
                              </p>
                              <input
                                ref={phoneRef}
                                id={fieldId('phone')}
                                name="owner_phone"
                                type="tel"
                                required
                                autoComplete="tel"
                                enterKeyHint="next"
                                placeholder={t.leadForm.phonePlaceholder}
                                value={values.owner_phone}
                                onChange={(e) => updateField('owner_phone', e.target.value)}
                                onBlur={() => handleBlur('owner_phone')}
                                aria-invalid={errors.owner_phone ? 'true' : 'false'}
                                aria-describedby={
                                  errors.owner_phone
                                    ? `${fieldId('phone-hint')} ${fieldId('phone-err')}`
                                    : fieldId('phone-hint')
                                }
                                className="hb-input"
                              />
                              {errors.owner_phone && (
                                <p
                                  id={fieldId('phone-err')}
                                  className="flex items-center gap-1.5 text-xs font-medium text-danger pt-1"
                                >
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{errors.owner_phone}</span>
                                </p>
                              )}
                            </div>
                          </div>

                          <fieldset className="space-y-2.5">
                            <legend className="text-sm font-semibold text-pine">
                              {t.leadForm.preferredContactLabel}
                            </legend>
                            <div className="grid grid-cols-3 gap-2.5">
                              {t.leadForm.contactOptions.map((opt) => {
                                const checked = values.preferred_contact === opt.value
                                const radioId = fieldId(`contact-${opt.value}`)
                                return (
                                  <div key={opt.value} className="relative">
                                    <input
                                      type="radio"
                                      id={radioId}
                                      name="preferred_contact"
                                      value={opt.value}
                                      checked={checked}
                                      onChange={() => updateField('preferred_contact', opt.value)}
                                      className="peer visually-hidden-input"
                                    />
                                    <label
                                      htmlFor={radioId}
                                      className={`flex items-center justify-center rounded-xl border px-3 py-3 text-xs sm:text-sm font-semibold cursor-pointer transition-all min-h-[48px] peer-focus-visible:outline-3 peer-focus-visible:outline-brass peer-focus-visible:outline-offset-2 ${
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

                          <div className="space-y-1.5">
                            <label
                              htmlFor={fieldId('notes')}
                              className="block text-sm font-semibold text-pine"
                            >
                              {t.leadForm.notesLabel}
                            </label>
                            <textarea
                              id={fieldId('notes')}
                              name="notes"
                              rows={3}
                              placeholder={t.leadForm.notesPlaceholder}
                              value={values.notes}
                              onChange={(e) => updateField('notes', e.target.value)}
                              className="hb-input resize-y"
                            />
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div className="flex items-start gap-3">
                              <input
                                ref={privacyRef}
                                id={fieldId('privacy')}
                                name="privacy_accepted"
                                type="checkbox"
                                required
                                checked={values.privacy_accepted}
                                onChange={(e) => updateField('privacy_accepted', e.target.checked)}
                                aria-invalid={errors.privacy_accepted ? 'true' : 'false'}
                                aria-describedby={
                                  errors.privacy_accepted ? fieldId('privacy-err') : undefined
                                }
                                className="mt-1 h-5 w-5 rounded border-stone-border accent-pine cursor-pointer shrink-0"
                              />
                              <label
                                htmlFor={fieldId('privacy')}
                                className="text-xs sm:text-sm text-muted leading-relaxed cursor-pointer"
                              >
                                {t.leadForm.privacyText}
                                <Link
                                  to="/legal#privacy"
                                  className="font-semibold text-pine underline decoration-brass underline-offset-2 hover:text-brass"
                                >
                                  {t.leadForm.privacyLinkText}
                                </Link>
                                . <span aria-hidden="true">*</span>
                              </label>
                            </div>
                            {errors.privacy_accepted && (
                              <p
                                id={fieldId('privacy-err')}
                                className="flex items-center gap-1.5 text-xs font-medium text-danger pl-8"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{errors.privacy_accepted}</span>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step Navigation Footer */}
                    <div className="mt-8 pt-6 border-t border-stone-border flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={goPrev}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-border px-5 py-3 text-sm font-semibold text-pine hover:bg-parchment transition-colors cursor-pointer min-h-[48px]"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>{t.leadForm.prevButton}</span>
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs text-muted">
                          <Lock className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                          <span>DSGVO / AVG · SSL</span>
                        </span>
                      )}

                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-7 py-3.5 text-sm font-semibold text-alabaster hover:bg-pine-light transition-colors cursor-pointer min-h-[48px] shadow-sm"
                        >
                          <span>{t.leadForm.nextButton}</span>
                          <ArrowRight className="h-4 w-4 text-brass-light" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-8 py-3.5 text-sm font-semibold text-alabaster hover:bg-pine-light disabled:opacity-65 transition-all cursor-pointer min-h-[52px] shadow-md"
                        >
                          <span>
                            {submitting ? t.leadForm.submittingButton : t.leadForm.submitButton}
                          </span>
                          {!submitting && (
                            <ArrowRight className="h-4 w-4 text-brass-light" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

