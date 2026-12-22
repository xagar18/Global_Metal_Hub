import { ChevronDown } from 'lucide-react'
import type { TechnicalFaqItem } from '../../types/corporate.ts'

export interface FaqAccordionProps {
  items: readonly TechnicalFaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  if (items.length === 0) return null

  return (
    <div className="gmh-faq-list">
      {items.map((item) => (
        <details key={item.id} className="gmh-faq-item">
          <summary className="gmh-faq-item__summary">
            <span>{item.question}</span>
            <ChevronDown className="gmh-faq-item__icon" aria-hidden="true" />
          </summary>
          <div className="gmh-faq-item__body">
            <p className="gmh-text-sm">{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
