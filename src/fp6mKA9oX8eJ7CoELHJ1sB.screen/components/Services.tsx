import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRightIcon, PlusIcon } from 'lucide-react'

import { SERVICES } from '../../shared/services'

export function Services({ onOpenService }: { onOpenService?: (id: string) => void }) {
  const [active, setActive] = useState(0)
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-5 py-14 sm:py-20 sm:px-8 lg:py-28 xl:px-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-3xl leading-tight font-bold tracking-[-0.025em] sm:text-[2.5rem]">
            If it fits in a lorry, we can carry it
          </h2>
          <ul className="mt-8 border-t border-line lg:min-h-[460px]">
            {SERVICES.map((service, index) => {
              const open = index === active
              return (
                <li key={service.title} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setActive(index)}
                      className={`flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-semibold tracking-[-0.01em] transition-colors duration-150 ${open ? 'text-blue' : 'text-ink hover:text-blue'}`}
                    >
                      {service.title}
                      {!open && <PlusIcon className="size-5 shrink-0" aria-hidden />}
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[46ch] text-lg leading-relaxed text-muted">{service.short}</p>
                        <button
                          type="button"
                          onClick={() => onOpenService?.(service.id)}
                          className="mt-3 mb-5 flex items-center gap-2 rounded-md py-1 font-semibold text-blue underline-offset-4 hover:underline"
                        >
                          See {service.title.toLowerCase()}
                          <ArrowRightIcon className="size-4" aria-hidden />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist lg:col-span-7 lg:aspect-auto lg:min-h-[560px]">
          {SERVICES.map((service, index) => (
            <img
              key={service.image}
              src={service.image}
              alt={index === active ? service.alt : ''}
              aria-hidden={index !== active}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ease-strong ${service.crop} ${index === active ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
