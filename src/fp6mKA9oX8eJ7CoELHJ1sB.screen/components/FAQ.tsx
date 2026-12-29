import React, { useState } from 'react'
import { ChevronDownIcon, HelpCircleIcon, PhoneIcon, MessageCircleIcon } from 'lucide-react'

import { COMPANY } from '../../shared/company'
import type { QuoteDraft } from '../../shared/quote'

type Props = {
  onQuote?: (draft: Partial<QuoteDraft>) => void
}

export function FAQ({ onQuote }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-5 py-16 sm:py-24 sm:px-8 xl:px-12">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading & Quick Help */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-3.5 py-1.5 text-sm font-semibold text-blue">
            <HelpCircleIcon className="size-4" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl">
            Everything you need to know about hiring our lorries
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Have questions about pricing, loading crew, or delivery areas? Find quick answers below or give us a direct call anytime.
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-mist p-6">
            <h3 className="font-display text-xl font-bold text-navy">Still have a question?</h3>
            <p className="mt-2 text-muted">
              Speak directly with our dispatch manager in Seeduwa / Colombo for custom requirements or immediate booking.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue px-5 font-semibold text-white transition-colors hover:bg-blue-deep"
              >
                <PhoneIcon className="size-4" />
                Call {COMPANY.phone}
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 font-semibold text-navy transition-colors hover:border-blue"
              >
                <MessageCircleIcon className="size-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Accordion */}
        <div className="space-y-4 lg:col-span-7">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-line bg-white transition-colors duration-150"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold text-ink sm:p-6 hover:text-blue"
                >
                  <span>{faq.question}</span>
                  <ChevronDownIcon
                    className={`size-5 shrink-0 text-blue transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-line/60 bg-white px-5 pt-3 pb-5 text-muted sm:px-6 sm:pb-6">
                    <p className="text-base leading-relaxed sm:text-lg">{faq.answer}</p>
                    {faq.action && (
                      <button
                        type="button"
                        onClick={() => onQuote?.({})}
                        className="mt-4 font-semibold text-blue underline-offset-4 hover:underline"
                      >
                        {faq.action} &rarr;
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  {
    question: 'How fast can I get a lorry near Seeduwa, Negombo, Ja-Ela, or Gampaha?',
    answer:
      'Our primary fleet depot is situated along the Seeduwa / Negombo Road corridor. For urgent bookings in Seeduwa, Katunayake, Negombo, Ja-Ela, and Gampaha, we can often dispatch a Dimo Batta or Isuzu lorry within 15 to 30 minutes of your call.',
    action: 'Request an immediate quote',
  },
  {
    question: 'What sizes of lorries do you have available for hire?',
    answer:
      'We operate a versatile fleet: Dimo Batta (for small jobs, single appliances, quick deliveries), Isuzu 10.5 ft (1-2 rooms / shop cargo), Isuzu 14.5 ft (standard house moves), Isuzu 16.5 ft (large homes, offices, bulk commercial goods), as well as 20 ft and 40 ft container haulage carriers.',
    action: 'View all fleet vehicles and specs',
  },
  {
    question: 'Do you provide helpers for loading and unloading furniture?',
    answer:
      'Yes, absolutely! Unlike basic transport drivers who only drive, Chithila Transport provides a dedicated, courteous, and careful loading crew. We safely carry heavy almirahs, sofas, refrigerators, washing machines, and boxed goods into the exact rooms of your new home.',
  },
  {
    question: 'How is the transport price calculated? Are there any hidden fees?',
    answer:
      'We believe in 100% transparency. Our price is fixed and agreed upon with you before we load — covering vehicle hire, driver, fuel, and optional loading crew. There are no surprise fuel surcharges or hidden mileage fees upon arrival.',
  },
  {
    question: 'Do you provide islandwide transport from Colombo / Gampaha to other cities?',
    answer:
      'Yes, we provide round-the-clock islandwide transport across Sri Lanka: Kandy, Galle, Matara, Kurunegala, Anuradhapura, Jaffna, Trincomalee, Batticaloa, Ratnapura, Badulla, and all 25 districts.',
  },
  {
    question: 'How do I book or get a quick quotation?',
    answer:
      'You can call our hotlines directly at 078 522 0563 or 077 413 9621, message us on WhatsApp at 077 522 0563, or use our online quote form right here on the website.',
    action: 'Calculate your quote online',
  },
]
