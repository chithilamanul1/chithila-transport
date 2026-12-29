import React, { useEffect, useState } from 'react'
import { CheckIcon, LoaderCircleIcon, PhoneIcon } from 'lucide-react'

import { COMPANY } from '../shared/company'
import { CITIES, LOADS } from '../shared/quote'
import { VEHICLES, findVehicle } from '../shared/vehicles'
import { SiteHeader } from '../shared/components/SiteHeader'
import { VehiclePhoto } from '../shared/components/VehiclePhoto'
import { Field } from '../shared/components/Field'
import { TripSummary } from './components/TripSummary'

type Props = Partial<typeof args> & {
  onSubmit?: () => void
  onHome?: () => void
  onNavigate?: (id: string) => void
}

export default function GetAQuote(props: Props) {
  const merged = { ...args, ...props }
  const { state, onSubmit, onHome, onNavigate } = merged
  const [trip, setTrip] = useState({
    from: merged.from,
    to: merged.to,
    vehicle: merged.vehicle,
    load: merged.load,
    date: '',
    name: '',
    phone: '',
  })
  const [tried, setTried] = useState(false)

  useEffect(() => {
    setTrip((current) => ({
      ...current,
      from: merged.from,
      to: merged.to,
      vehicle: merged.vehicle,
      load: merged.load,
    }))
  }, [merged.from, merged.to, merged.vehicle, merged.load])

  const set = (key: keyof typeof trip) => (value: string) => setTrip({ ...trip, [key]: value })
  const problems = findProblems(trip)
  const errors: Problems = tried || state === 'errors' ? problems : {}
  const sending = state === 'sending'

  if (state === 'sent') {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader hideQuote onHome={onHome} onNavigate={onNavigate} />
        <main className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20 xl:px-12">
          <div className="lg:col-span-7">
            <span className="grid size-14 place-items-center rounded-full bg-blue text-white">
              <CheckIcon className="size-7" aria-hidden />
            </span>
            <h1 role="status" className="mt-7 text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl">
              We have your request
            </h1>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
              We will call{trip.phone ? ` ${trip.phone}` : ' you'} with a price for your trip. Nothing is
              booked until you say yes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onHome}
                className="h-14 rounded-xl bg-blue px-7 text-lg font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97]"
              >
                Back to home
              </button>
              <a
                href={COMPANY.phoneHref}
                className="flex h-14 items-center justify-center gap-2 rounded-xl border border-line px-7 text-lg font-semibold whitespace-nowrap transition-colors duration-150 hover:border-blue hover:text-blue"
              >
                <PhoneIcon className="size-4" aria-hidden />
                {COMPANY.phone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <TripSummary trip={trip} vehicle={findVehicle(trip.vehicle)} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader hideQuote onHome={onHome} onNavigate={onNavigate} />
      <main className="mx-auto max-w-[1280px] px-5 py-9 sm:px-8 lg:py-14 xl:px-12">
        <h1 className="text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl">Get a quote</h1>
        <p className="mt-3 text-lg text-muted">Tell us about the trip and we will call you with a price.</p>
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              setTried(true)
              const first = Object.keys(problems)[0]
              if (first) document.getElementById(first)?.focus()
              else onSubmit?.()
            }}
            className="lg:col-span-7"
          >
            <fieldset disabled={sending}>
              <legend className="font-display text-xl font-semibold">The trip</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="from" label="Pick up from" error={errors.from} value={trip.from} onChange={set('from')} options={CITIES} placeholder="Choose a city" />
                <Field id="to" label="Deliver to" error={errors.to} value={trip.to} onChange={set('to')} options={CITIES} placeholder="Choose a city" />
                <Field id="date" label="Moving day" type="date" error={errors.date} value={trip.date} onChange={set('date')} />
                <Field id="load" label="Service" error={errors.load} value={trip.load} onChange={set('load')} options={LOADS} placeholder="Choose one" />
              </div>
            </fieldset>
            <fieldset disabled={sending} className="mt-10">
              <legend className="font-display text-xl font-semibold">The vehicle</legend>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {VEHICLES.map((vehicle) => (
                  <label
                    key={vehicle.id}
                    className="flex cursor-pointer items-center gap-4 rounded-xl border border-line p-3 sm:p-4 transition-colors duration-150 hover:border-navy has-checked:border-blue has-checked:bg-blue/5 has-checked:ring-1 has-checked:ring-blue has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue sm:flex-col sm:items-start"
                  >
                    <input
                      type="radio"
                      name="vehicle"
                      value={vehicle.id}
                      checked={trip.vehicle === vehicle.id}
                      onChange={() => set('vehicle')(vehicle.id)}
                      className="sr-only"
                    />
                    <span className="flex h-16 w-28 shrink-0 items-end sm:h-20 sm:w-full sm:max-w-44">
                      <span className="block mix-blend-multiply" style={{ width: `${vehicle.scale}%` }}>
                        <VehiclePhoto vehicle={vehicle} />
                      </span>
                    </span>
                    <span>
                      <span className="block font-semibold whitespace-nowrap">{vehicle.name}</span>
                      <span className="mt-0.5 block text-muted">{vehicle.suits}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset disabled={sending} className="mt-10">
              <legend className="font-display text-xl font-semibold">Your details</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" autoComplete="name" error={errors.name} value={trip.name} onChange={set('name')} />
                <Field id="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="07X XXX XXXX" error={errors.phone} value={trip.phone} onChange={set('phone')} />
              </div>
            </fieldset>
            <button
              type="submit"
              disabled={sending}
              className="mt-10 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-blue px-8 text-lg font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97] disabled:bg-navy-soft sm:w-auto sm:min-w-56"
            >
              {sending && <LoaderCircleIcon className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />}
              {sending ? 'Sending' : 'Request my price'}
            </button>
          </form>
          <div className="lg:sticky lg:top-8 lg:col-span-5">
            <TripSummary trip={trip} vehicle={findVehicle(trip.vehicle)} />
          </div>
        </div>
      </main>
    </div>
  )
}

export const args = {
  state: 'default',
  from: 'Colombo',
  to: 'Kandy',
  vehicle: 'isuzu-14',
  load: 'House Moving',
}

export const argTypes = {
  state: { control: 'select', options: ['default', 'errors', 'sending', 'sent'] },
  from: { control: 'text' },
  to: { control: 'text' },
  vehicle: {
    control: 'select',
    options: ['batta', 'isuzu-10', 'isuzu-14', 'isuzu-16', 'container-20', 'container-40'],
  },
  load: {
    control: 'select',
    options: ['House Moving', 'Office Moving', 'Transport Services', 'Company Transport', 'Something else'],
  },
}

type Problems = Partial<Record<'from' | 'to' | 'date' | 'load' | 'name' | 'phone', string>>

function findProblems(trip: Record<'from' | 'to' | 'date' | 'load' | 'name' | 'phone', string>): Problems {
  const problems: Problems = {}
  if (!trip.from) problems.from = 'Choose where we pick up.'
  if (!trip.to) problems.to = 'Choose where we deliver.'
  if (!trip.date) problems.date = 'Choose a day. You can change it later.'
  if (!trip.load) problems.load = 'Choose a service.'
  if (!trip.name.trim()) problems.name = 'Enter your name.'
  if (trip.phone.replace(/\D/g, '').length < 9) problems.phone = 'Enter a phone number we can call.'
  return problems
}
