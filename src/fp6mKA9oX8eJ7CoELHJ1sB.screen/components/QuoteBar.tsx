import React, { useState } from 'react'
import { ArrowLeftRightIcon, ArrowRightIcon, ChevronDownIcon } from 'lucide-react'

import { CITIES, EMPTY_QUOTE, type QuoteDraft } from '../../shared/quote'
import { VEHICLES } from '../../shared/vehicles'

export function QuoteBar({ onQuote }: { onQuote?: (draft: Partial<QuoteDraft>) => void }) {
  const [from, setFrom] = useState(EMPTY_QUOTE.from)
  const [to, setTo] = useState(EMPTY_QUOTE.to)
  const [vehicle, setVehicle] = useState(EMPTY_QUOTE.vehicle)
  const [turns, setTurns] = useState(0)
  const cities = CITIES.map((city) => ({ value: city, label: city }))
  return (
    <form
      aria-label="Start a quote"
      onSubmit={(event) => {
        event.preventDefault()
        onQuote?.({ from, to, vehicle })
      }}
      className="grid rounded-2xl bg-white p-3 shadow-[0_24px_60px_rgba(1,43,91,0.18)] lg:grid-cols-[1fr_auto_1fr_1.15fr_auto] lg:items-center"
    >
      <div className="lg:pr-5">
        <BarSelect label="Pick up from" placeholder="Choose a city" value={from} onChange={setFrom} options={cities} />
      </div>
      <div className="relative h-px bg-line lg:h-12 lg:w-px">
        <button
          type="button"
          aria-label="Swap pick-up and drop-off"
          onClick={() => {
            setFrom(to)
            setTo(from)
            setTurns(turns + 1)
          }}
          className="absolute top-1/2 right-4 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-blue transition-colors duration-150 hover:border-blue lg:right-auto lg:left-1/2 lg:-translate-x-1/2"
        >
          <ArrowLeftRightIcon
            className="size-4 transition-transform duration-200 ease-strong motion-reduce:transition-none"
            style={{ transform: `rotate(${turns * 180}deg)` }}
          />
        </button>
      </div>
      <div className="lg:pl-5">
        <BarSelect label="Deliver to" placeholder="Choose a city" value={to} onChange={setTo} options={cities} />
      </div>
      <div className="border-t border-line lg:border-t-0 lg:border-l">
        <BarSelect
          label="Vehicle"
          value={vehicle}
          onChange={setVehicle}
          options={VEHICLES.map((item) => ({ value: item.id, label: item.name }))}
        />
      </div>
      <button
        type="submit"
        className="mt-2 flex h-14 items-center justify-center gap-2 rounded-xl bg-blue px-7 text-lg font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97] lg:mt-0 lg:h-16"
      >
        Get my price
        <ArrowRightIcon className="size-5" aria-hidden />
      </button>
    </form>
  )
}

type BarSelectProps = {
  label: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}

function BarSelect({ label, placeholder, value, onChange, options }: BarSelectProps) {
  return (
    <label className="relative block rounded-xl transition-colors duration-150 hover:bg-mist">
      <span className="pointer-events-none absolute top-3 left-4 text-sm text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-[72px] w-full appearance-none truncate rounded-xl bg-transparent pt-6 pr-10 pl-4 text-lg font-semibold ${value ? 'text-ink' : 'text-muted'}`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-4 bottom-4 hidden size-4 text-muted lg:block" aria-hidden />
    </label>
  )
}
