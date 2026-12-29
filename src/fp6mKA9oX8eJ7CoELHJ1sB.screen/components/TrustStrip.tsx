import React from 'react'

export function TrustStrip() {
  return (
    <section aria-label="About Chithila Transport" className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:pt-16 xl:px-12">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.title} className="flex flex-col border-l-2 border-blue/30 pl-4 sm:pl-5">
            <dt className="font-display text-[1.625rem] leading-tight font-bold tracking-[-0.03em] text-navy sm:text-3xl lg:text-4xl">
              {fact.title}
            </dt>
            <dd className="mt-1 text-muted sm:text-base">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

const FACTS = [
  { title: '10+ Years', detail: 'Sri Lanka’s trusted transport provider' },
  { title: 'Fixed Price', detail: 'Agreed before loading, no hidden fees' },
  { title: 'Local Hubs', detail: 'Seeduwa, Negombo, Ja-Ela, Gampaha' },
  { title: 'Islandwide', detail: 'Careful crew, pick-up & delivery' },
]
