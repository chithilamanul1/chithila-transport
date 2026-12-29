import React from 'react'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-[1280px] px-5 py-14 sm:py-20 sm:px-8 lg:py-28 xl:px-12">
      <h2 className="text-3xl leading-tight font-bold tracking-[-0.025em] sm:text-[2.5rem]">
        From first call to last box
      </h2>
      <ol className="mt-10 grid lg:mt-14 lg:grid-cols-3">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="relative border-l-2 border-dashed border-navy/30 pb-10 pl-9 last:border-transparent last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-10 lg:pr-12 lg:pb-0 lg:pl-0 lg:last:border-navy/30"
          >
            <span className="absolute top-0 -left-[21px] grid size-10 place-items-center rounded-full bg-navy font-display font-bold text-white lg:-top-[21px] lg:left-0">
              {index + 1}
            </span>
            <h3 className="pt-1.5 text-xl font-semibold tracking-[-0.01em] lg:pt-0">{step.title}</h3>
            <p className="mt-2 max-w-[38ch] text-lg leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const STEPS = [
  {
    title: 'Tell us the load',
    body: 'Where from, where to, and what you are moving. A rough list is enough.',
  },
  {
    title: 'Agree the price',
    body: 'We call you back with one figure that covers the lorry, driver and fuel.',
  },
  {
    title: 'We load and go',
    body: 'The crew arrives on the day you chose, and the driver rings before drop-off.',
  },
]
