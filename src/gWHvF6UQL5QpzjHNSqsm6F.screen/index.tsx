import React, { useEffect, useState } from 'react'
import { CheckIcon } from 'lucide-react'

import { SiteHeader } from '../shared/components/SiteHeader'
import { SiteFooter } from '../shared/components/SiteFooter'
import { VehiclePhoto } from '../shared/components/VehiclePhoto'
import { scrollToSection } from '../shared/scrollToSection'
import { SERVICES } from '../shared/services'
import { findVehicle } from '../shared/vehicles'
import type { QuoteDraft } from '../shared/quote'

type Props = Partial<typeof args> & {
  /** Service to open on, when arriving from another page. */
  section?: string
  onHome?: () => void
  onNavigate?: (id: string) => void
  onQuote?: (draft: Partial<QuoteDraft>) => void
}

export default function Services(props: Props) {
  const { heading, intro, section, onHome, onNavigate, onQuote } = { ...args, ...props }
  const [active, setActive] = useState(section ?? SERVICES[0].id)

  useEffect(() => {
    if (section) scrollToSection(section, false)
  }, [section])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-30% 0px -65% 0px' }
    )
    SERVICES.forEach((service) => {
      const target = document.getElementById(service.id)
      if (target) observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader current="services" onHome={onHome} onNavigate={onNavigate} onQuote={() => onQuote?.({})} />
      <main className="mx-auto max-w-[1280px] px-5 pt-9 pb-14 sm:px-8 sm:pt-12 sm:pb-20 lg:pt-20 lg:pb-28 xl:px-12">
        <h1 className="max-w-[18ch] text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          {heading}
        </h1>
        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted">{intro}</p>
        <nav aria-label="Jump to a service" className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToSection(service.id)}
              className="h-12 rounded-xl bg-mist px-2 text-[0.9375rem] font-semibold whitespace-nowrap text-navy active:bg-line"
            >
              {service.title}
            </button>
          ))}
        </nav>
        <div className="mt-8 grid items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <nav aria-label="Our services" className="hidden lg:sticky lg:top-12 lg:col-span-4 lg:block">
            <ul className="border-l-2 border-line">
              {SERVICES.map((service) => {
                const on = service.id === active
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      aria-current={on ? 'true' : undefined}
                      onClick={() => scrollToSection(service.id)}
                      className={`-ml-0.5 block w-full border-l-2 py-3 pl-6 text-left font-display text-xl font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 ${on ? 'border-blue text-blue' : 'border-transparent text-muted hover:text-ink'}`}
                    >
                      {service.title}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="space-y-14 sm:space-y-20 lg:col-span-8 lg:space-y-28">
            {SERVICES.map((service) => (
              <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className="scroll-mt-22 lg:scroll-mt-10">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-mist sm:aspect-video">
                  <img src={service.image} alt={service.alt} className={`size-full object-cover ${service.crop}`} />
                </div>
                <h2 id={`${service.id}-title`} className="mt-8 text-3xl leading-tight font-bold tracking-[-0.025em] sm:text-4xl">
                  {service.title}
                </h2>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 sm:gap-10">
                  <p className="text-lg leading-relaxed text-muted">{service.body}</p>
                  <ul className="space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3 text-lg">
                        <CheckIcon className="mt-1 size-5 shrink-0 text-blue" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <h3 className="mt-9 font-semibold">Vehicles that suit it</h3>
                <ul className="mt-3 grid border-t border-line sm:grid-cols-3 sm:border-b">
                  {service.vehicles.map((id) => {
                    const vehicle = findVehicle(id)
                    return (
                      <li key={id} className="border-b border-line sm:border-b-0">
                        <button
                          type="button"
                          aria-label={`Quote ${service.title} with ${vehicle.name}`}
                          onClick={() => onQuote?.({ load: service.title, vehicle: id })}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold transition-colors duration-150 hover:text-blue sm:flex-col sm:items-start sm:justify-end"
                        >
                          <span className="order-2 flex h-14 w-36 items-end justify-end sm:order-none sm:h-20 sm:justify-start">
                            <span className="block" style={{ width: `${vehicle.scale}%` }}>
                              <VehiclePhoto vehicle={vehicle} />
                            </span>
                          </span>
                          <span className="whitespace-nowrap">{vehicle.name}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => onQuote?.({ load: service.title, vehicle: service.vehicles[1] })}
                  className="mt-8 h-14 w-full rounded-xl bg-blue px-7 text-lg font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97] sm:w-auto"
                >
                  {service.action}
                </button>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter onNavigate={onNavigate} onQuote={() => onQuote?.({})} />
    </div>
  )
}

export const args = {
  heading: 'Homes, offices and goods, moved with care',
  intro: 'Four ways to use our lorries and crew. Choose the one closest to your job and we will send a price for it.',
}

export const argTypes = {
  heading: { control: 'text' },
  intro: { control: 'text' },
}
