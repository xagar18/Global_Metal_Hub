/**
 * Global Metal Hub — Pure Frontend Enquiry Validation Logic
 *
 * Completely isolated from UI components and submission transport so rules
 * stay testable and reusable across every enquiry surface.
 */

import type {
  EnquiryFormValues,
  EnquiryValidationErrors,
} from '../../types/enquiry.ts'

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.csv',
  '.dwg',
  '.dxf',
  '.png',
  '.jpg',
  '.jpeg',
] as const

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024 // 10 MB

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s().-]+$/

export function validateAttachmentFile(file: {
  name: string
  size: number
}): string | null {
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'File exceeds the 10 MB size limit. Please attach a smaller drawing or BOQ file.'
  }

  const lowerName = file.name.toLowerCase()
  const hasAllowedExtension = ALLOWED_ATTACHMENT_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext),
  )

  if (!hasAllowedExtension) {
    return 'Unsupported file type. Allowed formats: PDF, DOC/DOCX, XLS/XLSX, CSV, DWG/DXF, PNG, or JPG.'
  }

  return null
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {}

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).'
  }

  if (values.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organisation name.'
  }

  const cleanEmail = values.email.trim()
  if (!cleanEmail) {
    errors.email = 'Please enter your business email address.'
  } else if (!EMAIL_REGEX.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).'
  }

  const cleanPhone = values.phone.trim()
  const digitCount = cleanPhone.replace(/\D/g, '').length
  if (!cleanPhone) {
    errors.phone = 'Please enter a contact phone or WhatsApp number.'
  } else if (
    !PHONE_ALLOWED_CHARS_REGEX.test(cleanPhone) ||
    digitCount < 7 ||
    digitCount > 16
  ) {
    errors.phone =
      'Please enter a valid phone or WhatsApp number (7–16 digits, optional + country code).'
  }

  if (values.productRequirement.trim().length < 3) {
    errors.productRequirement =
      'Please describe the required material, grade, or industrial product.'
  }

  const cleanQty = values.quantity.trim()
  if (!cleanQty) {
    errors.quantity = 'Please enter your required quantity (e.g. 5 MT, 120 m, 50 pcs).'
  } else if (!/[1-9]/.test(cleanQty)) {
    errors.quantity =
      'Quantity must include a non-zero numeric value (e.g. 2 MT or 100 pcs).'
  }

  if (values.deliveryLocation.trim().length < 2) {
    errors.deliveryLocation =
      'Please specify your delivery city, country, or destination port.'
  }

  return errors
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
