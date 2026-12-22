/**
 * Global Metal Hub — Isolated Frontend Enquiry Submission Handler
 *
 * FRONTEND-ONLY PLACEHOLDER IMPLEMENTATION:
 * No backend API, database, or email delivery service is connected in this
 * stage. When you connect your backend later, set `VITE_ENQUIRY_API_URL` or
 * replace the transport call inside `submitEnquiry` without modifying any UI.
 */

import type { ContactPageData } from '../../types/corporate.ts'
import type {
  EnquirySubmissionPayload,
  EnquirySubmissionResult,
} from '../../types/enquiry.ts'

export const ENQUIRY_API_CONFIG = {
  /**
   * TODO (Backend Stage): Configure your production enquiry API endpoint via
   * environment variable `VITE_ENQUIRY_API_URL` (e.g. `/api/enquiries`).
   * Keep credentials/secrets strictly on the server—never in frontend env vars.
   */
  endpointUrl: (import.meta.env.VITE_ENQUIRY_API_URL as string | undefined) || null,
  demoDelayMs: 320,
} as const

export function formatEnquirySummaryText(
  payload: EnquirySubmissionPayload,
): string {
  const lines = [
    'GLOBAL METAL HUB — QUOTATION ENQUIRY SUMMARY',
    '--------------------------------------------',
    `Product / Material Requirement: ${payload.product.productRequirement}`,
    payload.product.materialName
      ? `Material Category: ${payload.product.materialName}`
      : '',
    payload.product.gradeName ? `Grade: ${payload.product.gradeName}` : '',
    payload.product.productFormName
      ? `Product Form: ${payload.product.productFormName}`
      : '',
    payload.sourcePageUrl ? `Product Page URL: ${payload.sourcePageUrl}` : '',
    `Required Quantity: ${payload.product.quantity}`,
    payload.product.dimensions
      ? `Dimensions / Size: ${payload.product.dimensions}`
      : '',
    payload.product.thickness
      ? `Thickness / Schedule: ${payload.product.thickness}`
      : '',
    payload.product.standard
      ? `Applicable Standard: ${payload.product.standard}`
      : '',
    `Delivery Location: ${payload.delivery.location}`,
    payload.delivery.requiredDeliveryDate
      ? `Required Delivery Date: ${payload.delivery.requiredDeliveryDate}`
      : '',
    '',
    `Full Name: ${payload.contact.fullName}`,
    `Company Name: ${payload.contact.companyName}`,
    `Email Address: ${payload.contact.email}`,
    `Phone / WhatsApp: ${payload.contact.phone}`,
    payload.additional.requirements
      ? `Additional Requirements: ${payload.additional.requirements}`
      : '',
    payload.additional.attachment
      ? `Selected Attachment (attach manually until API connected): ${payload.additional.attachment.name}`
      : '',
  ].filter((line, idx, arr) => {
    if (line !== '') return true
    return idx > 0 && arr[idx - 1] !== ''
  })

  return lines.join('\n')
}

export function buildMailtoEnquiryHref(
  salesEmail: string,
  payload: EnquirySubmissionPayload,
): string {
  const subjectTarget =
    payload.product.productName ??
    payload.product.productRequirement ??
    'Industrial Metal Quotation'
  const summary = formatEnquirySummaryText(payload)
  return `mailto:${salesEmail}?subject=${encodeURIComponent(`RFQ — ${subjectTarget}`)}&body=${encodeURIComponent(summary)}`
}

/**
 * Returns a prefilled WhatsApp enquiry URL ONLY when a verified WhatsApp number
 * is explicitly configured in `src/data/contact/contact.json`.
 */
export function buildWhatsAppEnquiryUrl(
  contactData: ContactPageData,
  payload: EnquirySubmissionPayload,
): string | null {
  if (!contactData.whatsapp.verified || !contactData.whatsapp.number) {
    return null
  }
  const cleanDigits = contactData.whatsapp.number.replace(/\D/g, '')
  if (!cleanDigits) return null

  const text = [
    'Hello Global Metal Hub,',
    `Enquiry: ${payload.product.productRequirement}`,
    payload.product.quantity ? `Quantity: ${payload.product.quantity}` : '',
    payload.delivery.location ? `Delivery: ${payload.delivery.location}` : '',
    payload.sourcePageUrl ? `Ref: ${payload.sourcePageUrl}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`
}

/**
 * Single reusable submission entry point.
 * Runs a transparent frontend-only placeholder flow when no API endpoint is
 * configured so the UI never fakes a real server submission.
 */
export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
  endpointOverride?: string | null,
): Promise<EnquirySubmissionResult> {
  const endpoint = endpointOverride ?? ENQUIRY_API_CONFIG.endpointUrl

  if (!endpoint) {
    await new Promise((resolve) =>
      window.setTimeout(resolve, ENQUIRY_API_CONFIG.demoDelayMs),
    )

    return {
      mode: 'demo_placeholder',
      message:
        'Frontend demonstration only — no backend API is connected yet. Your enquiry details passed validation and are formatted below for direct email dispatch or copying.',
      payload,
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      return {
        mode: 'api_error',
        message: `Unable to submit enquiry (HTTP ${response.status}). Please retry or send directly via email.`,
        payload,
      }
    }

    return {
      mode: 'api_success',
      message:
        'Thank you. Your quotation enquiry has been received by our sales desk.',
      payload,
    }
  } catch {
    return {
      mode: 'api_error',
      message:
        'Network error while connecting to the enquiry endpoint. You can dispatch your validated enquiry directly by email below.',
      payload,
    }
  }
}
