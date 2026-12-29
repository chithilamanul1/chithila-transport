import React from 'react'
import {
  MapPinIcon,
  PhoneIcon,
  MessageCircleIcon,
  TruckIcon,
  ClockIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
} from 'lucide-react'

import { COMPANY } from '../../shared/company'
import type { QuoteDraft } from '../../shared/quote'

type Props = {
  onQuote?: (draft: Partial<QuoteDraft>) => void
}

export function Locations({ onQuote }: Props) {
  return (
    <section id="locations" className="relative bg-mist py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 xl:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-3.5 py-1.5 text-sm font-semibold text-blue">
              <MapPinIcon className="size-4" />
              Sri Lanka's #1 Transport Coverage
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Lorry for hire in <span className="text-blue">Seeduwa, Negombo, Ja-Ela, Gampaha</span> &amp; all of Sri Lanka
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Whether you need an immediate Dimo Batta for small loads or a 16 ft Isuzu lorry with an experienced crew for house moving, our fleet is stationed right near you for fast dispatch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-navy px-5 font-semibold text-white transition-colors hover:bg-navy-soft"
            >
              <PhoneIcon className="size-4" />
              Quick Call: {COMPANY.phone}
            </a>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-navy/20 bg-white px-5 font-semibold text-navy transition-colors hover:border-blue hover:text-blue"
            >
              <MessageCircleIcon className="size-4 text-[#25D366]" />
              WhatsApp Booking
            </a>
          </div>
        </div>

        {/* Primary Hub Highlights */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRIMARY_HUBS.map((hub) => (
            <div
              key={hub.city}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-blue/40 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold tracking-wide uppercase text-blue">
                    <TruckIcon className="size-4" />
                    {hub.badge}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-muted">
                    <ClockIcon className="size-3 text-blue" />
                    {hub.response}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink">
                  {hub.city}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-deep">{hub.subAreas}</p>
                <p className="mt-3 text-base leading-relaxed text-muted">{hub.description}</p>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => onQuote?.({ from: hub.city })}
                  className="inline-flex w-full items-center justify-between font-semibold text-navy group-hover:text-blue"
                >
                  <span>Hire lorry from {hub.city}</span>
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Areas & Islandwide Banner */}
        <div className="mt-8 rounded-2xl bg-navy p-6 text-white sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pale">
                <ShieldCheckIcon className="size-4 text-blue" />
                Islandwide Service Guarantee
              </span>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Need transport to or from any other city in Sri Lanka?
              </h3>
              <p className="mt-2 max-w-[65ch] text-base text-pale sm:text-lg">
                We regularly operate routes connecting Katunayake, Wattala, Kandana, Kelaniya, Minuwangoda, Ragama, Kiribathgoda, Colombo, Kandy, Kurunegala, Galle, Matara, and all 25 districts with fixed, pre-agreed rates.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {OTHER_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => onQuote?.({ from: area })}
                    className="rounded-lg bg-navy-soft px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue"
                  >
                    Lorry in {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={() => onQuote?.({})}
                className="w-full rounded-xl bg-white px-6 py-4 text-center font-bold text-navy transition-transform hover:bg-mist active:scale-95 sm:w-auto"
              >
                Get a quote for your city
              </button>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <MessageCircleIcon className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PRIMARY_HUBS = [
  {
    city: 'Seeduwa',
    badge: 'Main Operational Hub',
    response: '15-min Dispatch',
    subAreas: 'Katunayake, Raddoluwa, Kotugoda',
    description:
      'Fast lorry hire near Seeduwa and Bandaranaike Airport. Ideal for home relocation, cargo handling, and urgent goods transfers along Negombo Road.',
  },
  {
    city: 'Negombo',
    badge: 'Express Transport',
    response: '20-min Dispatch',
    subAreas: 'Kochchikade, Katana, Periyamulla, Dalupotha',
    description:
      'Premier transport service in Negombo. Dimo Batta and closed-body Isuzu lorries for house moves, hotel supplies, seafood cargo, and commercial goods.',
  },
  {
    city: 'Ja-Ela',
    badge: 'Commercial & Industrial',
    response: '20-min Dispatch',
    subAreas: 'Ekala Industrial Zone, Kandana, Tudella',
    description:
      'Reliable lorry for hire in Ja-Ela and Ekala. Factory loads, heavy warehouse shipments, machinery moving, and safe residential shifting with helpers.',
  },
  {
    city: 'Gampaha',
    badge: 'District Central Hub',
    response: '25-min Dispatch',
    subAreas: 'Yakkala, Miriswatta, Ganemulla, Nittambuwa',
    description:
      'The #1 transport company in Gampaha. Long-distance and inter-city transport linking Colombo, Kandy Road, and all suburban centers with verified crew.',
  },
]

const OTHER_AREAS = [
  'Katunayake',
  'Wattala',
  'Kandana',
  'Kelaniya',
  'Minuwangoda',
  'Ragama',
  'Kiribathgoda',
  'Kadawatha',
  'Divulapitiya',
  'Colombo',
  'Kandy',
  'Kurunegala',
  'Galle',
]
