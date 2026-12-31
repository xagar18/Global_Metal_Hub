/**
 * Global Metal Hub — Production Enquiry Submission Handler
 *
 * Supports three production delivery transports:
 * 1. Custom Backend API (`VITE_ENQUIRY_API_URL`) — POST JSON payload.
 * 2. Netlify Forms (`VITE_NETLIFY_FORMS_ENABLED=true`) — POST multipart/URL-encoded
 *    form payload to `/__forms.html` (`form-name=gmh-enquiry`) with file upload support.
 * 3. Direct Email Dispatch (default) — Validates and formats the full structured RFQ
 *    for direct dispatch to `sales@gmhmetal.com` via mailto, clipboard copy, or phone.
 */

import type { ContactPageData } from '../../types/corporate.ts'
import type {
  EnquirySubmissionPayload,
  EnquirySubmissionResult,
} from '../../types/enquiry.ts'

function isEnvFlagEnabled(value: unknown): boolean {
  if (typeof value === 'boolean') return value
  if (typeof value !== 'string') return false
  const normalized = value.trim().toLowerCase()
  return normalized === 'true' || normalized === '1' || normalized === 'yes'
}

export const ENQUIRY_TRANSPORT_CONFIG = {
  endpointUrl:
    (typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined'
      ? (import.meta.env.VITE_ENQUIRY_API_URL as string | undefined)
      : undefined) || null,
  netlifyFormsEnabled:
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined' &&
    isEnvFlagEnabled(import.meta.env.VITE_NETLIFY_FORMS_ENABLED),
  netlifyFormName: 'gmh-enquiry',
  netlifyFormAction: '/__forms.html',
} as const

export interface SubmitEnquiryOptions {
  endpointOverride?: string | null
  attachmentFile?: File | null
  botField?: string
}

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
      ? `Reference File Selected (please attach in email): ${payload.additional.attachment.name}`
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

function buildFlatFormFields(
  payload: EnquirySubmissionPayload,
  botField = '',
): Record<string, string> {
  return {
    'form-name': ENQUIRY_TRANSPORT_CONFIG.netlifyFormName,
    'bot-field': botField,
    fullName: payload.contact.fullName,
    companyName: payload.contact.companyName,
    email: payload.contact.email,
    phone: payload.contact.phone,
    materialName: payload.product.materialName ?? '',
    gradeName: payload.product.gradeName ?? '',
    productFormName: payload.product.productFormName ?? '',
    productRequirement: payload.product.productRequirement,
    quantity: payload.product.quantity,
    dimensions: payload.product.dimensions ?? '',
    thickness: payload.product.thickness ?? '',
    standard: payload.product.standard ?? '',
    deliveryLocation: payload.delivery.location,
    requiredDeliveryDate: payload.delivery.requiredDeliveryDate ?? '',
    additionalRequirements: payload.additional.requirements ?? '',
    sourcePageUrl: payload.sourcePageUrl ?? '',
  }
}

/**
 * Single reusable production enquiry submission entry point.
 */
export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
  options: SubmitEnquiryOptions = {},
): Promise<EnquirySubmissionResult> {
  const endpoint =
    options.endpointOverride ?? ENQUIRY_TRANSPORT_CONFIG.endpointUrl

  // 1. Custom Backend API Endpoint (when configured via VITE_ENQUIRY_API_URL)
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        return {
          mode: 'error',
          channel: 'api',
          message: `We could not transmit your enquiry automatically (HTTP ${response.status}). Please retry or send your formatted RFQ directly to our sales desk below.`,
          payload,
        }
      }

      return {
        mode: 'submitted',
        channel: 'api',
        message:
          'Thank you. Your quotation enquiry has been received by the Global Metal Hub sales and export desk.',
        payload,
      }
    } catch {
      return {
        mode: 'error',
        channel: 'api',
        message:
          'A network error occurred while submitting your enquiry. You can dispatch your validated RFQ directly via email or telephone below.',
        payload,
      }
    }
  }

  // 2. Netlify Forms Submission (when enabled via VITE_NETLIFY_FORMS_ENABLED=true)
  if (ENQUIRY_TRANSPORT_CONFIG.netlifyFormsEnabled) {
    try {
      const fields = buildFlatFormFields(payload, options.botField ?? '')
      let response: Response

      if (options.attachmentFile) {
        const formData = new FormData()
        for (const [key, value] of Object.entries(fields)) {
          formData.append(key, value)
        }
        formData.append('attachment', options.attachmentFile)
        response = await fetch(ENQUIRY_TRANSPORT_CONFIG.netlifyFormAction, {
          method: 'POST',
          body: formData,
        })
      } else {
        const encoded = new URLSearchParams(fields).toString()
        response = await fetch(ENQUIRY_TRANSPORT_CONFIG.netlifyFormAction, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded,
        })
      }

      if (!response.ok) {
        return {
          mode: 'error',
          channel: 'netlify_forms',
          message: `Automatic form delivery returned HTTP ${response.status}. Use the direct email or copy buttons below to send your enquiry immediately to sales@gmhmetal.com.`,
          payload,
        }
      }

      return {
        mode: 'submitted',
        channel: 'netlify_forms',
        message:
          'Thank you. Your quotation enquiry has been submitted to the Global Metal Hub sales and export desk.',
        payload,
      }
    } catch {
      return {
        mode: 'error',
        channel: 'netlify_forms',
        message:
          'A network error prevented automatic form delivery. Please send your formatted enquiry directly via email or phone below.',
        payload,
      }
    }
  }

  // 3. Direct Email Dispatch (transparent, zero fake-submission behaviour)
  return {
    mode: 'direct_email',
    channel: 'email_dispatch',
    message:
      'Your quotation details have been validated and formatted into a structured RFQ for our Mumbai sales desk. Click below to open your email client addressed to sales@gmhmetal.com, or copy the enquiry summary.',
    payload,
  }
}
