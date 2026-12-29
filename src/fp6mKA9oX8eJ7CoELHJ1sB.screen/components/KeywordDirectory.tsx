import React from 'react'
import {
  Building2Icon,
  HomeIcon,
  TruckIcon,
  CalculatorIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  ShieldCheckIcon,
  PhoneIcon,
  MessageCircleIcon,
} from 'lucide-react'

import { COMPANY } from '../../shared/company'
import type { QuoteDraft } from '../../shared/quote'

type Props = {
  onQuote?: (draft: Partial<QuoteDraft>) => void
}

export function KeywordDirectory({ onQuote }: Props) {
  return (
    <section
      id="relocation-guide"
      aria-labelledby="relocation-guide-title"
      className="border-y border-line bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 xl:px-12">
        {/* Header */}
        <div className="max-w-[840px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3.5 py-1.5 text-sm font-semibold text-navy">
            <ShieldCheckIcon className="size-4 text-blue" />
            Sri Lanka’s #1 Rated Moving &amp; Shifting Directory
          </span>
          <h2
            id="relocation-guide-title"
            className="mt-4 text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
          >
            Professional <span className="text-blue">Office Movers</span>, <span className="text-blue">House Shifting Services</span> &amp; Transport Solutions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Whether you are searching for trusted office movers near you, cheap house removals, furniture shifting helpers, or mobile structure transport, Chithila Transport provides certified drivers, careful loading crew, and transparent fixed pricing.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Pillar 1: House Shifting Services */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-mist/40 p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-blue/50 hover:bg-white hover:shadow-lg">
            <div>
              <div className="grid size-12 place-items-center rounded-xl bg-blue/10 text-blue">
                <HomeIcon className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                House Shifting &amp; Home Relocation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Complete residential moving services. We pack, load, transport, and unload furniture, appliances, and household items safely room by room.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>House shifting services near me</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Full house removals &amp; relocation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Household items &amp; furniture shifting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Dismantling, packing &amp; reassembly</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Local house shifting &amp; intercity moves</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onQuote?.({ load: 'House Moving' })}
              className="mt-6 flex w-full items-center justify-between border-t border-line/80 pt-4 font-semibold text-navy transition-colors hover:text-blue"
            >
              <span>Quote house shifting</span>
              <ArrowRightIcon className="size-4" />
            </button>
          </div>

          {/* Pillar 2: Office Movers */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-mist/40 p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-blue/50 hover:bg-white hover:shadow-lg">
            <div>
              <div className="grid size-12 place-items-center rounded-xl bg-navy/10 text-navy">
                <Building2Icon className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                Office Movers &amp; Commercial Relocation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Corporate moving solutions for companies of all sizes. Desks, cubicles, IT hardware, and records moved with zero operational downtime.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Commercial office movers near me</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Cubicle movers &amp; workstation installation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Office furniture moving &amp; removal</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Internal office moves &amp; floor shifting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>After-hours &amp; weekend office relocation</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onQuote?.({ load: 'Office Moving' })}
              className="mt-6 flex w-full items-center justify-between border-t border-line/80 pt-4 font-semibold text-navy transition-colors hover:text-blue"
            >
              <span>Quote office move</span>
              <ArrowRightIcon className="size-4" />
            </button>
          </div>

          {/* Pillar 3: Mobile Structure & Cabin Movers */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-mist/40 p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-blue/50 hover:bg-white hover:shadow-lg">
            <div>
              <div className="grid size-12 place-items-center rounded-xl bg-blue/10 text-blue">
                <TruckIcon className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                Mobile Home, Cabin &amp; Modular Movers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Specialized heavy transport for site cabins, modular buildings, container offices, and prefabricated structures across all provinces.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Mobile home movers &amp; trailer haulage</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Manufactured &amp; modular home movers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Site office cabins &amp; security booths</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>20 ft &amp; 40 ft shipping container moving</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Heavy building and structure transport</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onQuote?.({ load: 'Container Haulage (20ft / 40ft)' })}
              className="mt-6 flex w-full items-center justify-between border-t border-line/80 pt-4 font-semibold text-navy transition-colors hover:text-blue"
            >
              <span>Quote structure transport</span>
              <ArrowRightIcon className="size-4" />
            </button>
          </div>

          {/* Pillar 4: House Shifting Cost & Quick Removal Quotes */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-mist/40 p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-blue/50 hover:bg-white hover:shadow-lg">
            <div>
              <div className="grid size-12 place-items-center rounded-xl bg-navy/10 text-navy">
                <CalculatorIcon className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
                House Removal Costs &amp; Moving Quotes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Transparent and affordable pricing. Agree on one all-inclusive figure covering vehicle, fuel, driver, and loading helpers before moving day.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>House shifting transport charges per km</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Moving house price &amp; free quotes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Cost of removal company &amp; helpers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Small removals &amp; room shifting charges</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2Icon className="size-4 shrink-0 text-blue" />
                  <span>Storage between house moves available</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onQuote?.({})}
              className="mt-6 flex w-full items-center justify-between border-t border-line/80 pt-4 font-semibold text-navy transition-colors hover:text-blue"
            >
              <span>Get instant moving quote</span>
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>

        {/* Quick Search Tag Cloud for Organic Search Discovery */}
        <div className="mt-12 rounded-2xl bg-mist p-6 sm:p-8">
          <h4 className="font-display text-lg font-bold text-navy">
            Popular Relocation &amp; Transport Searches in Sri Lanka
          </h4>
          <p className="mt-1 text-sm text-muted">
            Find fast services matching your exact requirement:
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs sm:text-sm">
            {SEARCH_KEYWORDS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => onQuote?.({})}
                className="rounded-lg border border-line bg-white px-3 py-1.5 font-medium text-ink/80 transition-colors hover:border-blue hover:text-blue"
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <span className="text-sm font-semibold text-navy">
              Need immediate advice or a custom moving quotation?
            </span>
            <div className="flex gap-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-deep"
              >
                <PhoneIcon className="size-3.5" />
                Call {COMPANY.phone}
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-blue"
              >
                <MessageCircleIcon className="size-3.5 text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SEARCH_KEYWORDS = [
  'office movers',
  'house shifting services near me',
  'office moving companies near me',
  'mobile home movers',
  'house removal quotes',
  'office furniture movers',
  'cubicle movers',
  'moving house removals',
  'commercial movers',
  'cheap house movers near me',
  'house relocation service',
  'household shifting services near me',
  'small removals',
  'office relocation movers',
  'cheap mobile home movers',
  'house shifting transport charges',
  'furniture movers in home',
  'room shifting charges',
  'intercity house shifting',
  'modular home movers',
  'storage between house moves',
  'corporate office movers',
  'cheap house removals',
  'full house removals',
  'local house removals company',
  'office furniture removals',
  'moving house price',
  'manufactured home movers',
  'packing service for home moves',
  'trailer home movers',
  'affordable home and office removals',
  'it relocation & office moves',
  'home shifters cargo movers',
]
