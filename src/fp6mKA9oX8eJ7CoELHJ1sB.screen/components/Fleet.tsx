import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import type { QuoteDraft } from '../../shared/quote'
import { VEHICLES, findVehicle } from '../../shared/vehicles'
import { VehiclePhoto, cargoSpan } from '../../shared/components/VehiclePhoto'

type Props = {
  opensOn: string
  onQuote?: (draft: Partial<QuoteDraft>) => void
}

export function Fleet({ opensOn, onQuote }: Props) {
  const [selected, setSelected] = useState<string>(opensOn)
  const vehicle = findVehicle(selected)
  const cargo = cargoSpan(vehicle)
  return (
    <section id="fleet" className="bg-mist py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 xl:px-12">
        <div>
          <h2 className="text-3xl leading-tight font-bold tracking-[-0.025em] sm:text-[2.5rem]">
            From a Dimo Batta to a 40 ft container
          </h2>
          <div role="group" aria-label="Vehicle" className="mt-8 grid grid-cols-2 rounded-xl bg-white p-1.5 sm:grid-cols-3 lg:grid-cols-6">
            {VEHICLES.map((item) => {
              const on = item.id === vehicle.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(item.id)}
                  className="relative h-12 rounded-lg px-2 font-semibold whitespace-nowrap"
                >
                  {on && (
                    <motion.span
                      layoutId="fleet-size"
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0 rounded-lg bg-navy"
                    />
                  )}
                  <span className={`relative transition-colors duration-150 ${on ? 'text-white' : 'text-ink'}`}>
                    {item.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="relative flex aspect-[1200/540] items-end justify-center overflow-hidden bg-mist lg:col-span-8">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={vehicle.id}
                initial={{ x: -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 120, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="relative mix-blend-multiply"
                style={{ width: `${vehicle.scale}%` }}
              >
                <VehiclePhoto vehicle={vehicle} alt={`${vehicle.name}, side view`} />
                {vehicle.length && <span
                  className="absolute bottom-full flex items-center gap-2 text-sm font-semibold text-blue before:h-2.5 before:w-px before:bg-blue after:h-2.5 after:w-px after:bg-blue sm:gap-3 sm:text-base"
                  style={{
                    left: `${cargo.left}%`,
                    width: `${cargo.width}%`,
                  }}
                >
                  <span className="-ml-2 h-px flex-1 bg-blue sm:-ml-3" />
                  {vehicle.length}
                  <span className="-mr-2 h-px flex-1 bg-blue sm:-mr-3" />
                </span>}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">{vehicle.name}</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink lg:min-h-[7.5rem]">{vehicle.summary}</p>
            <dl className="mt-6 border-t border-line">
              <Spec label="Good for" value={vehicle.suits} />
            </dl>
            <button
              type="button"
              onClick={() => onQuote?.({ vehicle: vehicle.id })}
              className="mt-7 h-14 w-full rounded-xl bg-blue px-7 text-lg font-semibold text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97] sm:w-auto"
            >
              Quote this vehicle
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  )
}
