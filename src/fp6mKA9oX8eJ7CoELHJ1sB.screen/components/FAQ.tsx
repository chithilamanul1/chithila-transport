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
            Everything you need to know about our house shifting &amp; office moving services
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Got questions about house removal costs, cubicle moving, mobile cabin transport, or vehicle sizes? Find clear answers below or connect directly with our transport dispatch team.
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-mist p-6">
            <h3 className="font-display text-xl font-bold text-navy">Need custom moving advice?</h3>
            <p className="mt-2 text-muted">
              Speak directly with our logistics manager for commercial office quotes, complex house removals, or emergency dispatch.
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
    question: 'How are house removal costs and house shifting transport charges calculated?',
    answer:
      'Our house shifting charges depend on trip distance (km), lorry size (from Dimo Batta up to 16.5 ft Isuzu), and whether you need helpers for loading and unloading. Unlike other services with surprise mileage fees, we provide a 100% fixed, transparent quote agreed upon before we load.',
    action: 'Get a free house shifting quote',
  },
  {
    question: 'Do your office movers dismantle and transport cubicles, workstations, and office furniture?',
    answer:
      'Yes! Our commercial office movers handle cubicle dismantling, executive desk moving, conference table transport, ergonomic chairs, and filing cabinets. We also transport computers, printers, and sensitive IT equipment with extreme care. Weekend and after-hours corporate relocation is available so your business suffers zero downtime.',
    action: 'Quote corporate office relocation',
  },
  {
    question: 'Can you transport mobile homes, prefabricated cabins, or modular structures?',
    answer:
      'Yes, we provide specialized structure transport for mobile site offices, prefabricated security cabins, modular containers, and portable construction units. We use heavy-duty Isuzu flatbed/chassis and container carriers with certified tie-downs and route planning across Sri Lanka.',
    action: 'Inquire about mobile structure movers',
  },
  {
    question: 'Do you provide helpers for loading, carrying, and unloading furniture?',
    answer:
      'Yes, absolutely. Chithila Transport provides polite, experienced, and strong loading helpers. We carefully carry heavy almirahs, double-door fridges, washing machines, sofa sets, and boxes up stairs or into the specific rooms of your new home.',
  },
  {
    question: 'How fast can I get a lorry for hire near Seeduwa, Negombo, Ja-Ela, or Gampaha?',
    answer:
      'Our primary dispatch hub is located along the Seeduwa / Negombo Road corridor. For urgent bookings in Seeduwa, Katunayake, Negombo, Ja-Ela, Kandana, and Gampaha, we can dispatch a Dimo Batta or Isuzu lorry within 15 to 30 minutes.',
    action: 'Request immediate dispatch',
  },
  {
    question: 'Do you offer small removals, single-item furniture moves, or room shifting?',
    answer:
      'Yes! You do not need to book a huge lorry for a single item. We offer cheap small removals and room shifting using our agile Dimo Batta or 10.5 ft Isuzu. Perfect for moving a refrigerator, bed, sofa, or student room shifting.',
    action: 'Quote small removal',
  },
  {
    question: 'Do you provide intercity house shifting across all districts of Sri Lanka?',
    answer:
      'Yes, we provide 24/7 long-distance and intercity home and office removals connecting Colombo and Gampaha to Kandy, Kurunegala, Galle, Matara, Anuradhapura, Jaffna, Trincomalee, Batticaloa, Ratnapura, Badulla, and all 25 districts.',
  },
  {
    question: 'Can you provide storage between house moves?',
    answer:
      'If your new house or commercial space is not ready on moving day, we coordinate temporary short-term storage and staged delivery so your belongings stay safe until move-in day.',
  },
]
