import {
  AlertCircle,
  Check,
  ChevronDown,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react'
import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { getProductFormSpecProfile } from '../../lib/catalog/product-specs.ts'
import {
  buildGradeProductUrl,
  buildGradeUrl,
  buildMaterialUrl,
  getAllMaterials,
  getGradeProducts,
  getMaterialBySlug,
  getSiteConfig,
} from '../../lib/catalog/queries.ts'
import { contactPageData } from '../../lib/corporate/index.ts'
import {
  buildMailtoEnquiryHref,
  buildWhatsAppEnquiryUrl,
  formatEnquirySummaryText,
  submitEnquiry,
} from '../../lib/enquiry/submitEnquiry.ts'
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  formatFileSize,
  validateAttachmentFile,
  validateEnquiryForm,
} from '../../lib/enquiry/validation.ts'
import { buildCanonicalUrl } from '../../lib/seo/metadata.ts'
import type {
  EnquiryFormValues,
  EnquirySubmissionPayload,
  EnquirySubmissionResult,
  EnquiryValidationErrors,
} from '../../types/enquiry.ts'

export interface EnquiryFormProps {
  idPrefix?: string
  headingId?: string
  heading?: string
  eyebrow?: string
  intro?: string
  initialMaterialSlug?: string
  initialGradeSlug?: string
  initialProductSlug?: string
  initialTopic?: string
  initialQuantity?: string
  initialDimensions?: string
  initialThickness?: string
  initialAdditionalRequirements?: string
  /** Exact canonical URL when embedded directly on a material/grade/product page */
  productPageUrl?: string
  /** Optional custom button text (e.g. "Send Enquiry" on Contact page) */
  submitLabel?: string
  /** Optional custom submission override for future API/test integration */
  onSubmitPayload?: (
    payload: EnquirySubmissionPayload,
  ) => Promise<EnquirySubmissionResult>
}

function buildInitialRequirementText(params: {
  materialName?: string
  gradeName?: string
  productFormName?: string
  topic?: string
}): string {
  const { materialName, gradeName, productFormName, topic } = params
  if (gradeName && productFormName) {
    return `${gradeName} ${productFormName} (${materialName ?? ''})`.trim()
  }
  if (gradeName && materialName) {
    return `${gradeName} (${materialName})`
  }
  if (materialName) {
    return `${materialName} Industrial Supply`
  }
  if (topic) {
    return `${topic} Requirement`
  }
  return ''
}

export function EnquiryForm({
  idPrefix = 'rfq',
  headingId,
  heading = 'Request a Quotation',
  eyebrow = 'B2B Trade Enquiry Form',
  intro = 'Complete the required fields below. Product details passed from any catalogue page are automatically populated and can be modified anytime.',
  initialMaterialSlug = '',
  initialGradeSlug = '',
  initialProductSlug = '',
  initialTopic = '',
  initialQuantity = '',
  initialDimensions = '',
  initialThickness = '',
  initialAdditionalRequirements = '',
  productPageUrl,
  submitLabel = 'Submit Quotation Enquiry',
  onSubmitPayload,
}: EnquiryFormProps) {
  const site = getSiteConfig()
  const materials = getAllMaterials()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const selectedFileRef = useRef<File | null>(null)
  const [botField, setBotField] = useState('')

  const createInitialValues = (): EnquiryFormValues => {
    const mat = initialMaterialSlug
      ? getMaterialBySlug(initialMaterialSlug)
      : undefined
    const grade =
      mat && initialGradeSlug
        ? mat.grades.find((g) => g.slug === initialGradeSlug)
        : undefined
    const gradeForms =
      mat && grade ? getGradeProducts(mat.slug, grade.slug) : []
    const form = gradeForms.find(
      (f) => f.productType.slug === initialProductSlug,
    )

    return {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      materialSlug: mat?.slug ?? '',
      gradeSlug: grade?.slug ?? '',
      productSlug: form?.productType.slug ?? '',
      productRequirement: buildInitialRequirementText({
        materialName: mat?.name,
        gradeName: grade?.name,
        productFormName: form?.productType.name,
        topic: initialTopic,
      }),
      quantity: initialQuantity,
      dimensions: initialDimensions,
      thickness: initialThickness,
      standard: '',
      deliveryLocation: '',
      requiredDeliveryDate: '',
      additionalRequirements:
        initialAdditionalRequirements ||
        (initialTopic === 'MTC'
          ? 'Please include Mill Test Certificate (MTC) / technical datasheet availability.'
          : ''),
      attachment: null,
    }
  }

  const [values, setValues] = useState<EnquiryFormValues>(createInitialValues)
  const [errors, setErrors] = useState<EnquiryValidationErrors>({})
  const [attachmentError, setAttachmentError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [showOptionalSpecs, setShowOptionalSpecs] = useState(
    Boolean(initialDimensions || initialThickness),
  )

  const selectedMaterial = values.materialSlug
    ? getMaterialBySlug(values.materialSlug)
    : undefined
  const availableGrades = selectedMaterial?.grades ?? []
  const selectedGrade = availableGrades.find((g) => g.slug === values.gradeSlug)
  const availableProducts =
    selectedMaterial && selectedGrade
      ? getGradeProducts(selectedMaterial.slug, selectedGrade.slug)
      : []
  const selectedProduct = availableProducts.find(
    (p) => p.productType.slug === values.productSlug,
  )

  const specProfile = selectedProduct
    ? getProductFormSpecProfile(selectedProduct.productType.id)
    : null

  const resolvedProductName =
    selectedGrade && selectedProduct
      ? `${selectedGrade.name} ${selectedProduct.productType.name}`
      : selectedGrade
        ? selectedGrade.name
        : selectedMaterial
          ? selectedMaterial.name
          : null

  const resolvedSourceUrl =
    productPageUrl ??
    (selectedMaterial && selectedGrade && selectedProduct
      ? buildCanonicalUrl(
          buildGradeProductUrl(
            selectedMaterial.slug,
            selectedGrade.slug,
            selectedProduct.productType.slug,
          ),
        )
      : selectedMaterial && selectedGrade
        ? buildCanonicalUrl(
            buildGradeUrl(selectedMaterial.slug, selectedGrade.slug),
          )
        : selectedMaterial
          ? buildCanonicalUrl(buildMaterialUrl(selectedMaterial.slug))
          : null)

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    nextValue: EnquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (result) setResult(null)
  }

  const handleMaterialChange = (nextSlug: string) => {
    const nextMat = nextSlug ? getMaterialBySlug(nextSlug) : undefined
    setValues((prev) => ({
      ...prev,
      materialSlug: nextSlug,
      gradeSlug: '',
      productSlug: '',
      productRequirement: nextMat
        ? buildInitialRequirementText({ materialName: nextMat.name })
        : prev.productRequirement,
    }))
    setResult(null)
  }

  const handleGradeChange = (nextSlug: string) => {
    const nextGrade = availableGrades.find((g) => g.slug === nextSlug)
    setValues((prev) => ({
      ...prev,
      gradeSlug: nextSlug,
      productSlug: '',
      productRequirement:
        selectedMaterial && nextGrade
          ? buildInitialRequirementText({
              materialName: selectedMaterial.name,
              gradeName: nextGrade.name,
            })
          : prev.productRequirement,
    }))
    setResult(null)
  }

  const handleProductFormChange = (nextSlug: string) => {
    const nextForm = availableProducts.find(
      (f) => f.productType.slug === nextSlug,
    )
    setValues((prev) => ({
      ...prev,
      productSlug: nextSlug,
      productRequirement:
        selectedMaterial && selectedGrade && nextForm
          ? buildInitialRequirementText({
              materialName: selectedMaterial.name,
              gradeName: selectedGrade.name,
              productFormName: nextForm.productType.name,
            })
          : prev.productRequirement,
    }))
    setResult(null)
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      selectedFileRef.current = null
      updateField('attachment', null)
      setAttachmentError(null)
      return
    }

    const validationError = validateAttachmentFile(file)
    if (validationError) {
      selectedFileRef.current = null
      setAttachmentError(validationError)
      updateField('attachment', null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    selectedFileRef.current = file
    setAttachmentError(null)
    updateField('attachment', {
      name: file.name,
      sizeBytes: file.size,
      mimeType: file.type || 'application/octet-stream',
    })
  }

  const handleClearFile = () => {
    selectedFileRef.current = null
    updateField('attachment', null)
    setAttachmentError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleReset = () => {
    selectedFileRef.current = null
    setBotField('')
    setValues(createInitialValues())
    setErrors({})
    setAttachmentError(null)
    setResult(null)
    setCopied(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const buildPayload = (submittedAtIso = ''): EnquirySubmissionPayload => ({
    submittedAtIso,
    sourcePageUrl: resolvedSourceUrl,
    contact: {
      fullName: values.fullName.trim(),
      companyName: values.companyName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    },
    product: {
      materialName: selectedMaterial?.name ?? null,
      materialSlug: selectedMaterial?.slug ?? null,
      gradeName: selectedGrade?.name ?? null,
      gradeSlug: selectedGrade?.slug ?? null,
      productFormName: selectedProduct?.productType.name ?? null,
      productFormSlug: selectedProduct?.productType.slug ?? null,
      productName: resolvedProductName,
      productRequirement: values.productRequirement.trim(),
      quantity: values.quantity.trim(),
      dimensions: values.dimensions.trim() || null,
      thickness: values.thickness.trim() || null,
      standard: values.standard.trim() || null,
    },
    delivery: {
      location: values.deliveryLocation.trim(),
      requiredDeliveryDate: values.requiredDeliveryDate.trim() || null,
    },
    additional: {
      requirements: values.additionalRequirements.trim() || null,
      attachment: values.attachment,
    },
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateEnquiryForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setResult(null)
      const firstErrorFieldMap: [keyof EnquiryValidationErrors, string][] = [
        ['fullName', `${idPrefix}-full-name`],
        ['companyName', `${idPrefix}-company`],
        ['email', `${idPrefix}-email`],
        ['phone', `${idPrefix}-phone`],
        ['quantity', `${idPrefix}-quantity`],
        ['productRequirement', `${idPrefix}-requirement`],
        ['deliveryLocation', `${idPrefix}-location`],
      ]
      const firstInvalid = firstErrorFieldMap.find(
        ([field]) => Boolean(validationErrors[field]),
      )
      if (firstInvalid) {
        document.getElementById(firstInvalid[1])?.focus()
      }
      return
    }

    setIsSubmitting(true)
    setCopied(false)

    try {
      const payload = buildPayload(new Date().toISOString())
      const submissionResult = onSubmitPayload
        ? await onSubmitPayload(payload)
        : await submitEnquiry(payload, {
            attachmentFile: selectedFileRef.current,
            botField,
          })
      setResult(submissionResult)
    } finally {
      setIsSubmitting(false)
    }
  }

  const activePayload = result?.payload ?? buildPayload()
  const mailtoHref = buildMailtoEnquiryHref(
    site.contact.salesEmail,
    activePayload,
  )
  const whatsappUrl = buildWhatsAppEnquiryUrl(contactPageData, activePayload)

  const handleCopySummary = async () => {
    const summaryText = formatEnquirySummaryText(activePayload)
    let ok = false

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(summaryText)
        ok = true
      } catch {
        ok = false
      }
    }

    if (!ok && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = summaryText
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.top = '-9999px'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        ok = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        ok = false
      }
    }

    setCopied(ok)
    if (ok && typeof window !== 'undefined') {
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  const errorCount = Object.keys(errors).length
  const hasAutoContext = Boolean(selectedMaterial || selectedGrade || selectedProduct)
  const optionalDetailCount = [
    values.dimensions.trim(),
    values.thickness.trim(),
    values.standard.trim(),
    values.requiredDeliveryDate.trim(),
    values.attachment ? values.attachment.name : '',
  ].filter(Boolean).length

  return (
    <div className="gmh-card gmh-card--spacious">
      <div className="gmh-stack gmh-stack--md">
        <div>
          <span className="gmh-eyebrow">{eyebrow}</span>
          <h2
            id={headingId}
            className="gmh-h2"
            style={{ marginTop: 'var(--space-2)' }}
          >
            {heading}
          </h2>
          <p className="gmh-text-sm" style={{ marginTop: 'var(--space-2)' }}>
            {intro}
          </p>
        </div>

        {/* Auto-Detected Product Context Strip */}
        {hasAutoContext && (
          <div className="gmh-prefill-box" aria-label="Detected product context">
            <div className="gmh-prefill-box__head">
              <span className="gmh-badge gmh-badge--gold">
                Selected Product Context
              </span>
              <span className="gmh-text-xs">
                Auto-populated from catalogue · editable below
              </span>
            </div>
            <dl className="gmh-prefill-grid">
              {selectedMaterial && (
                <div className="gmh-prefill-item">
                  <dt>Material Category</dt>
                  <dd>{selectedMaterial.name}</dd>
                </div>
              )}
              {selectedGrade && (
                <div className="gmh-prefill-item">
                  <dt>Grade</dt>
                  <dd>{selectedGrade.name}</dd>
                </div>
              )}
              {selectedProduct && (
                <div className="gmh-prefill-item">
                  <dt>Product Form</dt>
                  <dd>{selectedProduct.productType.name}</dd>
                </div>
              )}
              {resolvedProductName && (
                <div className="gmh-prefill-item">
                  <dt>Product Name</dt>
                  <dd>{resolvedProductName}</dd>
                </div>
              )}
              {resolvedSourceUrl && (
                <div
                  className="gmh-prefill-item"
                  style={{ gridColumn: '1 / -1' }}
                >
                  <dt>Product Page URL</dt>
                  <dd className="gmh-code-spec gmh-prefill-url">
                    {resolvedSourceUrl}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {errorCount > 0 && (
          <div className="gmh-form-alert gmh-form-alert--error" role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <div>
              <strong>
                Please review {errorCount}{' '}
                {errorCount === 1 ? 'required field' : 'required fields'} below.
              </strong>
              <p className="gmh-text-xs">
                Fields marked with * are required to prepare your quotation
                enquiry.
              </p>
            </div>
          </div>
        )}

        <form
          name="gmh-enquiry"
          method="POST"
          className="gmh-form gmh-form--medium"
          onSubmit={handleSubmit}
          noValidate
        >
          <input type="hidden" name="form-name" value="gmh-enquiry" />
          <div className="gmh-sr-only" aria-hidden="true">
            <label htmlFor={`${idPrefix}-bot-field`}>
              Leave this field empty
            </label>
            <input
              id={`${idPrefix}-bot-field`}
              name="bot-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
          </div>
          {/* CORE CONTACT & ENQUIRY DETAILS (Compact Medium Layout) */}
          <div className="gmh-form-grid gmh-form-grid--2">
            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-full-name`} className="gmh-label">
                Full Name <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-full-name`}
                type="text"
                required
                autoComplete="name"
                className={`gmh-input${errors.fullName ? ' is-invalid' : ''}`}
                aria-invalid={errors.fullName ? 'true' : undefined}
                aria-describedby={
                  errors.fullName ? `${idPrefix}-full-name-err` : undefined
                }
                placeholder="Enter your full name"
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
              />
              {errors.fullName && (
                <span
                  id={`${idPrefix}-full-name-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-company`} className="gmh-label">
                Company Name <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-company`}
                type="text"
                required
                autoComplete="organization"
                className={`gmh-input${errors.companyName ? ' is-invalid' : ''}`}
                aria-invalid={errors.companyName ? 'true' : undefined}
                aria-describedby={
                  errors.companyName ? `${idPrefix}-company-err` : undefined
                }
                placeholder="Enter your company name"
                value={values.companyName}
                onChange={(e) => updateField('companyName', e.target.value)}
              />
              {errors.companyName && (
                <span
                  id={`${idPrefix}-company-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.companyName}
                </span>
              )}
            </div>

            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-email`} className="gmh-label">
                Email Address <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                required
                autoComplete="email"
                className={`gmh-input${errors.email ? ' is-invalid' : ''}`}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={
                  errors.email ? `${idPrefix}-email-err` : undefined
                }
                placeholder="name@company.com"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
              {errors.email && (
                <span
                  id={`${idPrefix}-email-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.email}
                </span>
              )}
            </div>

            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-phone`} className="gmh-label">
                Phone / WhatsApp <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                required
                autoComplete="tel"
                className={`gmh-input${errors.phone ? ' is-invalid' : ''}`}
                aria-invalid={errors.phone ? 'true' : undefined}
                aria-describedby={
                  errors.phone ? `${idPrefix}-phone-err` : undefined
                }
                placeholder="+91 98765 43210"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
              {errors.phone && (
                <span
                  id={`${idPrefix}-phone-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          <div className="gmh-field">
            <label htmlFor={`${idPrefix}-requirement`} className="gmh-label">
              Product / Material Requirement{' '}
              <span className="gmh-label__required">*</span>
            </label>
            <input
              id={`${idPrefix}-requirement`}
              type="text"
              required
              className={`gmh-input${errors.productRequirement ? ' is-invalid' : ''}`}
              aria-invalid={errors.productRequirement ? 'true' : undefined}
              aria-describedby={
                errors.productRequirement
                  ? `${idPrefix}-requirement-err`
                  : undefined
              }
              placeholder="e.g., SS 304 Seamless Pipes, Aluminium 6061 Plates, or general enquiry"
              value={values.productRequirement}
              onChange={(e) =>
                updateField('productRequirement', e.target.value)
              }
            />
            {errors.productRequirement && (
              <span
                id={`${idPrefix}-requirement-err`}
                className="gmh-field__error"
                role="alert"
              >
                {errors.productRequirement}
              </span>
            )}
          </div>

          <div className="gmh-form-grid gmh-form-grid--2">
            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-quantity`} className="gmh-label">
                Quantity <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-quantity`}
                type="text"
                required
                className={`gmh-input${errors.quantity ? ' is-invalid' : ''}`}
                aria-invalid={errors.quantity ? 'true' : undefined}
                aria-describedby={
                  errors.quantity ? `${idPrefix}-quantity-err` : undefined
                }
                placeholder="e.g., 5 MT, 150 m, 40 sheets"
                value={values.quantity}
                onChange={(e) => updateField('quantity', e.target.value)}
              />
              {errors.quantity && (
                <span
                  id={`${idPrefix}-quantity-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.quantity}
                </span>
              )}
            </div>

            <div className="gmh-field">
              <label htmlFor={`${idPrefix}-location`} className="gmh-label">
                Delivery Location{' '}
                <span className="gmh-label__required">*</span>
              </label>
              <input
                id={`${idPrefix}-location`}
                type="text"
                required
                className={`gmh-input${errors.deliveryLocation ? ' is-invalid' : ''}`}
                aria-invalid={errors.deliveryLocation ? 'true' : undefined}
                aria-describedby={
                  errors.deliveryLocation
                    ? `${idPrefix}-location-err`
                    : undefined
                }
                placeholder="City, Country, or Port"
                value={values.deliveryLocation}
                onChange={(e) =>
                  updateField('deliveryLocation', e.target.value)
                }
              />
              {errors.deliveryLocation && (
                <span
                  id={`${idPrefix}-location-err`}
                  className="gmh-field__error"
                  role="alert"
                >
                  {errors.deliveryLocation}
                </span>
              )}
            </div>
          </div>

          <div className="gmh-field">
            <label htmlFor={`${idPrefix}-notes`} className="gmh-label">
              Message / Additional Requirements{' '}
              <span className="gmh-text-xs" style={{ fontWeight: 400 }}>
                (Optional)
              </span>
            </label>
            <textarea
              id={`${idPrefix}-notes`}
              rows={3}
              className="gmh-textarea gmh-textarea--compact"
              placeholder="Dimensions, thickness/schedule, ASTM/ASME standard, MTC requirements, or delivery notes."
              value={values.additionalRequirements}
              onChange={(e) =>
                updateField('additionalRequirements', e.target.value)
              }
            />
          </div>

          {/* OPTIONAL TECHNICAL SPECS & BOQ ATTACHMENT (Collapsed by default) */}
          <div className="gmh-optional-specs">
            <button
              type="button"
              className="gmh-optional-specs__toggle"
              aria-expanded={showOptionalSpecs}
              aria-controls={`${idPrefix}-optional-specs`}
              onClick={() => setShowOptionalSpecs((prev) => !prev)}
            >
              <span className="gmh-optional-specs__label">
                <SlidersHorizontal size={15} aria-hidden="true" />
                <span>Add Technical Specs &amp; BOQ Attachment (Optional)</span>
                {optionalDetailCount > 0 && (
                  <span className="gmh-badge gmh-badge--gold">
                    {optionalDetailCount} added
                  </span>
                )}
              </span>
              <ChevronDown
                size={16}
                className={`gmh-optional-specs__chevron${showOptionalSpecs ? ' is-open' : ''}`}
                aria-hidden="true"
              />
            </button>

            <div
              id={`${idPrefix}-optional-specs`}
              className="gmh-optional-specs__panel"
              hidden={!showOptionalSpecs}
            >
              <div className="gmh-form-grid gmh-form-grid--2">
                <div className="gmh-field">
                  <label htmlFor={`${idPrefix}-material`} className="gmh-label">
                    Material Category
                  </label>
                  <select
                    id={`${idPrefix}-material`}
                    className="gmh-select"
                    value={values.materialSlug}
                    onChange={(e) => handleMaterialChange(e.target.value)}
                  >
                    <option value="">Select Material (Optional)</option>
                    {materials.map((mat) => (
                      <option key={mat.id} value={mat.slug}>
                        {mat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gmh-field">
                  <label htmlFor={`${idPrefix}-grade`} className="gmh-label">
                    Grade
                  </label>
                  <select
                    id={`${idPrefix}-grade`}
                    className="gmh-select"
                    value={values.gradeSlug}
                    disabled={!selectedMaterial}
                    onChange={(e) => handleGradeChange(e.target.value)}
                  >
                    <option value="">
                      {selectedMaterial
                        ? `Select ${selectedMaterial.name} Grade`
                        : 'Select Material First'}
                    </option>
                    {availableGrades.map((grade) => (
                      <option key={grade.id} value={grade.slug}>
                        {grade.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gmh-field">
                  <label htmlFor={`${idPrefix}-form`} className="gmh-label">
                    Product Form
                  </label>
                  <select
                    id={`${idPrefix}-form`}
                    className="gmh-select"
                    value={values.productSlug}
                    disabled={!selectedGrade}
                    onChange={(e) => handleProductFormChange(e.target.value)}
                  >
                    <option value="">
                      {selectedGrade
                        ? `Select ${selectedGrade.name} Form`
                        : 'Select Grade First'}
                    </option>
                    {availableProducts.map((item) => (
                      <option
                        key={item.productType.id}
                        value={item.productType.slug}
                      >
                        {item.productType.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="gmh-field">
                  <label htmlFor={`${idPrefix}-standard`} className="gmh-label">
                    Applicable Standard
                  </label>
                  <input
                    id={`${idPrefix}-standard`}
                    type="text"
                    className="gmh-input"
                    placeholder="e.g., ASTM A312, ASME SA240, EN 10204 3.1"
                    value={values.standard}
                    onChange={(e) => updateField('standard', e.target.value)}
                  />
                </div>

                <div className="gmh-field">
                  <label
                    htmlFor={`${idPrefix}-dimensions`}
                    className="gmh-label"
                  >
                    Dimensions / Size
                  </label>
                  <input
                    id={`${idPrefix}-dimensions`}
                    type="text"
                    className="gmh-input"
                    placeholder={
                      specProfile?.dimensionsPlaceholder ??
                      'e.g., 2" NB × 6m or 1500 × 3000 mm'
                    }
                    value={values.dimensions}
                    onChange={(e) => updateField('dimensions', e.target.value)}
                  />
                </div>

                <div className="gmh-field">
                  <label
                    htmlFor={`${idPrefix}-thickness`}
                    className="gmh-label"
                  >
                    {specProfile?.thicknessLabel ?? 'Thickness / Schedule'}
                  </label>
                  <input
                    id={`${idPrefix}-thickness`}
                    type="text"
                    className="gmh-input"
                    placeholder={
                      specProfile?.thicknessPlaceholder ??
                      'e.g., Sch 40S, 10 mm plate, 16 BWG'
                    }
                    value={values.thickness}
                    onChange={(e) => updateField('thickness', e.target.value)}
                  />
                </div>

                <div className="gmh-field">
                  <label htmlFor={`${idPrefix}-date`} className="gmh-label">
                    Required Delivery Date
                  </label>
                  <input
                    id={`${idPrefix}-date`}
                    type="date"
                    className="gmh-input"
                    value={values.requiredDeliveryDate}
                    onChange={(e) =>
                      updateField('requiredDeliveryDate', e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="gmh-field">
                <label htmlFor={`${idPrefix}-file`} className="gmh-label">
                  File Attachment (BOQ, Drawing, or Spec Sheet)
                </label>

                <div className="gmh-file-drop">
                  <input
                    ref={fileInputRef}
                    id={`${idPrefix}-file`}
                    type="file"
                    className="gmh-sr-only"
                    accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
                    onChange={handleFileChange}
                  />
                  <label
                    htmlFor={`${idPrefix}-file`}
                    className="gmh-btn gmh-btn--outline gmh-btn--sm"
                  >
                    <Paperclip size={14} aria-hidden="true" />
                    <span>
                      {values.attachment ? 'Change File' : 'Select File'}
                    </span>
                  </label>

                  {values.attachment ? (
                    <div className="gmh-file-chip">
                      <span className="gmh-text-xs gmh-code-spec">
                        {values.attachment.name} (
                        {formatFileSize(values.attachment.sizeBytes)})
                      </span>
                      <button
                        type="button"
                        className="gmh-btn gmh-btn--ghost gmh-btn--sm"
                        aria-label="Remove selected file"
                        onClick={handleClearFile}
                      >
                        <Trash2 size={13} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ) : (
                    <span className="gmh-field__hint">
                      PDF, Word, Excel, CSV, DWG/DXF, PNG or JPG (max 10 MB).
                    </span>
                  )}
                </div>

                {attachmentError && (
                  <span className="gmh-field__error" role="alert">
                    {attachmentError}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* FORM ACTIONS */}
          <div className="gmh-cluster gmh-cluster--between">
            <div className="gmh-cluster">
              <button
                type="submit"
                className="gmh-btn gmh-btn--primary gmh-btn--lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      size={16}
                      className="gmh-spin"
                      aria-hidden="true"
                    />
                    <span>Validating Enquiry...</span>
                  </>
                ) : (
                  <span>{submitLabel}</span>
                )}
              </button>

              <button
                type="button"
                className="gmh-btn gmh-btn--ghost gmh-btn--lg"
                disabled={isSubmitting}
                onClick={handleReset}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gmh-btn gmh-btn--secondary"
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
          </div>
        </form>

        {/* PRODUCTION ENQUIRY SUBMISSION & DISPATCH FEEDBACK */}
        {result && result.mode === 'direct_email' && (
          <div
            className="gmh-form-alert gmh-form-alert--ready"
            role="status"
            aria-live="polite"
          >
            <Check size={18} aria-hidden="true" />
            <div style={{ width: '100%' }}>
              <strong>
                Enquiry Validated — Ready to Send to {site.contact.salesEmail}
              </strong>
              <p className="gmh-text-sm" style={{ marginTop: 'var(--space-1)' }}>
                {result.message}
              </p>
              {activePayload.additional.attachment && (
                <p
                  className="gmh-text-xs"
                  style={{
                    marginTop: 'var(--space-2)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <strong>Attachment Reminder:</strong> Please attach{' '}
                  <span className="gmh-code-spec">
                    {activePayload.additional.attachment.name}
                  </span>{' '}
                  inside your email message before sending.
                </p>
              )}
              <div
                className="gmh-cluster"
                style={{ marginTop: 'var(--space-4)' }}
              >
                <a
                  href={mailtoHref}
                  className="gmh-btn gmh-btn--primary gmh-btn--sm"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Send via Email to {site.contact.salesEmail}</span>
                </a>
                <button
                  type="button"
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                  onClick={handleCopySummary}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied Enquiry Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy Enquiry Summary</span>
                    </>
                  )}
                </button>
                <a
                  href={site.contact.phoneHref}
                  className="gmh-btn gmh-btn--outline gmh-btn--sm"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>Call {site.contact.phoneDisplay}</span>
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                  >
                    <MessageSquare size={14} aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {result && result.mode === 'submitted' && (
          <div
            className="gmh-form-alert gmh-form-alert--success"
            role="status"
            aria-live="polite"
          >
            <Check size={18} aria-hidden="true" />
            <div>
              <strong>Enquiry Submitted</strong>
              <p className="gmh-text-sm">{result.message}</p>
            </div>
          </div>
        )}

        {result && result.mode === 'error' && (
          <div className="gmh-form-alert gmh-form-alert--error" role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <div>
              <strong>Automatic Submission Unavailable</strong>
              <p className="gmh-text-sm">{result.message}</p>
              <div
                className="gmh-cluster"
                style={{ marginTop: 'var(--space-3)' }}
              >
                <a
                  href={mailtoHref}
                  className="gmh-btn gmh-btn--primary gmh-btn--sm"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Send Directly via Email</span>
                </a>
                <button
                  type="button"
                  className="gmh-btn gmh-btn--secondary gmh-btn--sm"
                  onClick={handleCopySummary}
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
