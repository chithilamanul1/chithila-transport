import React from 'react'
import { ArrowRightIcon } from 'lucide-react'

import type { QuoteDraft } from '../../shared/quote'

export function Routes({ onQuote }: { onQuote?: (draft: Partial<QuoteDraft>) => void }) {
  return (
    <section id="routes" className="relative bg-navy lg:py-20">
      <img
        src="https://cdn.magicpatterns.com/patterns/generated-images/14c3291a-4fb8-4921-b6ab-038e481b84d5.jpg"
        alt="A navy lorry on a winding road through tea estates"
        className="aspect-[4/3] w-full object-cover object-[60%_50%] sm:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:object-[50%_70%]"
      />
      <div className="relative mx-auto max-w-[1280px] lg:px-8 xl:px-12">
        <div className="bg-white px-5 py-12 sm:px-8 lg:w-[440px] lg:rounded-2xl lg:p-9">
          <h2 className="text-3xl leading-tight font-bold tracking-[-0.025em]">Where are we driving?</h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Common runs from Colombo. Choose one to start a quote.
          </p>
          <ul className="mt-6 border-t border-line">
            {ROUTES.map((route) => (
              <li key={route.to} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => onQuote?.({ from: 'Colombo', to: route.to })}
                  className="group flex w-full items-center gap-4 py-3.5 text-left transition-colors duration-150 hover:text-blue"
                >
                  <span className="flex-1 font-display text-lg font-semibold">{route.to}</span>
                  <span className="text-muted tabular-nums">about {route.km} km</span>
                  <ArrowRightIcon
                    className="size-4 text-blue transition-transform duration-150 ease-strong group-hover:translate-x-1"
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onQuote?.({})}
            className="mt-5 rounded-md font-semibold text-blue underline-offset-4 hover:underline"
          >
            Going somewhere else?
          </button>
        </div>
      </div>
    </section>
  )
}

const ROUTES = [
  { to: 'Kandy', km: 115 },
  { to: 'Galle', km: 125 },
  { to: 'Anuradhapura', km: 205 },
  { to: 'Trincomalee', km: 265 },
  { to: 'Batticaloa', km: 315 },
  { to: 'Jaffna', km: 395 },
]
