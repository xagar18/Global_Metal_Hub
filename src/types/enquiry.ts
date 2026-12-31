/**
 * Global Metal Hub — Enquiry & Quotation Type Contracts
 *
 * Supports direct email dispatch, Netlify Forms, and custom backend APIs
 * without modifying form UI components.
 */

export interface EnquiryAttachmentMeta {
  name: string
  sizeBytes: number
  mimeType: string
}

export interface EnquiryFormValues {
  // Section 1: Contact Information (Required)
  fullName: string
  companyName: string
  email: string
  phone: string

  // Section 2: Product Requirements
  materialSlug: string
  gradeSlug: string
  productSlug: string
  productRequirement: string // Required (auto-populated from product context when available)
  quantity: string           // Required
  dimensions: string
  thickness: string
  standard: string

  // Section 3: Delivery Information
  deliveryLocation: string   // Required
  requiredDeliveryDate: string

  // Section 4: Additional Details
  additionalRequirements: string
  attachment: EnquiryAttachmentMeta | null
}

export type EnquiryFieldName = keyof EnquiryFormValues

export type EnquiryValidationErrors = Partial<Record<EnquiryFieldName, string>>

export interface EnquirySubmissionPayload {
  submittedAtIso: string
  sourcePageUrl: string | null
  contact: {
    fullName: string
    companyName: string
    email: string
    phone: string
  }
  product: {
    materialName: string | null
    materialSlug: string | null
    gradeName: string | null
    gradeSlug: string | null
    productFormName: string | null
    productFormSlug: string | null
    productName: string | null
    productRequirement: string
    quantity: string
    dimensions: string | null
    thickness: string | null
    standard: string | null
  }
  delivery: {
    location: string
    requiredDeliveryDate: string | null
  }
  additional: {
    requirements: string | null
    attachment: EnquiryAttachmentMeta | null
  }
}

export type EnquiryDeliveryChannel = 'api' | 'netlify_forms' | 'email_dispatch'

export interface EnquirySubmissionResult {
  mode: 'direct_email' | 'submitted' | 'error'
  channel: EnquiryDeliveryChannel
  message: string
  payload: EnquirySubmissionPayload
}
