export type Language = 'nl' | 'en'

export interface AcquiredPropertyDTO {
  id: number
  slug: string
  city: string
  region: string
  image_key: string
  property_type: string
  units_count: number
  living_area_sqm: number
  annual_rent_eur: number
  closing_days: number
  year_acquired: number
  title_en: string
  title_nl: string
  summary_en: string
  summary_nl: string
  highlight_en: string
  highlight_nl: string
  is_featured: boolean
}

export interface TestimonialDTO {
  id: number
  author_name: string
  role_en: string
  role_nl: string
  city: string
  quote_en: string
  quote_nl: string
  property_summary_en: string
  property_summary_nl: string
}

export interface FAQItemDTO {
  id: number
  category: string
  question_en: string
  question_nl: string
  answer_en: string
  answer_nl: string
}

export interface SiteOverviewDTO {
  metrics: {
    acquired_volume_millions: number
    units_acquired: number
    response_hours: number
    avg_closing_days: number
    broker_commission_percent: number
  }
  acquisitions: AcquiredPropertyDTO[]
  testimonials: TestimonialDTO[]
  faqs: FAQItemDTO[]
}

export interface PropertyInquiryPayload {
  property_type: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use' | 'portfolio'
  city_or_postal: string
  units_count: number
  monthly_rental_income?: string | null
  tenancy_status: 'fully_rented' | 'partially_rented' | 'long_term_tenants' | 'mixed'
  owner_name: string
  owner_email: string
  owner_phone: string
  preferred_contact: 'phone' | 'email' | 'whatsapp'
  preferred_language: Language
  notes?: string
  privacy_accepted: boolean
  website?: string
}

export interface CallbackRequestPayload {
  owner_name: string
  phone: string
  email?: string
  city?: string
  preferred_time: 'morning' | 'afternoon' | 'evening' | 'anytime'
  preferred_language: Language
  privacy_accepted: boolean
  website?: string
}

export interface SubmissionResponse {
  status: 'success' | 'error'
  reference_code?: string
  message?: string
  errors?: Record<string, string[]>
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

export async function fetchSiteOverview(signal?: AbortSignal): Promise<SiteOverviewDTO> {
  const response = await fetch(`${API_BASE}/overview/`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })
  if (!response.ok) {
    throw new Error(`Overview request failed (${response.status})`)
  }
  return (await response.json()) as SiteOverviewDTO
}

export async function submitPropertyInquiry(
  payload: PropertyInquiryPayload,
): Promise<SubmissionResponse> {
  const response = await fetch(`${API_BASE}/inquiries/valuation/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = (await response.json()) as SubmissionResponse
  if (!response.ok) {
    return {
      status: 'error',
      errors: data.errors ?? { non_field_errors: ['Submission failed. Please check your details.'] },
    }
  }
  return data
}

export async function submitCallbackRequest(
  payload: CallbackRequestPayload,
): Promise<SubmissionResponse> {
  const response = await fetch(`${API_BASE}/inquiries/callback/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = (await response.json()) as SubmissionResponse
  if (!response.ok) {
    return {
      status: 'error',
      errors: data.errors ?? { non_field_errors: ['Callback request failed.'] },
    }
  }
  return data
}

