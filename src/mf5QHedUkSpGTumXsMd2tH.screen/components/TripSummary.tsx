import React from 'react'
import { format, parseISO } from 'date-fns'

import { COMPANY } from '../../shared/company'
import type { Vehicle } from '../../shared/vehicles'

type Props = {
  trip: { from: string; to: string; load: string; date: string }
  vehicle: Vehicle
}

export function TripSummary({ trip, vehicle }: Props) {
  return (
    <section aria-label="Your trip" className="rounded-2xl bg-navy p-6 text-white sm:p-8">
      <h2 className="text-lg font-semibold">Your trip</h2>
      <ol className="mt-6">
        <li className="relative pb-9 pl-8">
          <span className="absolute top-2 left-0 size-3.5 rounded-full border-2 border-white" />
          <span className="absolute top-7 bottom-0 left-1.5 border-l-2 border-dashed border-pale/60" />
          <span className="block text-pale">Pick up</span>
          <span className="block font-display text-2xl font-bold tracking-[-0.02em]">{trip.from || 'Not chosen yet'}</span>
        </li>
        <li className="relative pl-8">
          <span className="absolute top-2 left-0 size-3.5 rounded-full bg-white" />
          <span className="block text-pale">Drop off</span>
          <span className="block font-display text-2xl font-bold tracking-[-0.02em]">{trip.to || 'Not chosen yet'}</span>
        </li>
      </ol>
      <dl className="mt-8 border-t border-navy-soft">
        <Row label="Vehicle" value={vehicle.name} />
        <Row label="Service" value={trip.load || 'Not chosen yet'} />
        <Row label="Day" value={trip.date ? format(parseISO(trip.date), 'EEE d MMM yyyy') : 'Not chosen yet'} />
      </dl>
      <p className="mt-6 leading-relaxed text-pale">
        The price we give you covers the lorry, driver and fuel. You pay nothing to ask.
      </p>
      <p className="mt-4 font-semibold">{COMPANY.standing}</p>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-navy-soft py-3.5">
      <dt className="text-pale">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  )
}
