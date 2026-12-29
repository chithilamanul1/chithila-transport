import React, { useState } from 'react'
import { MenuIcon, MessageCircleIcon, PhoneIcon, XIcon } from 'lucide-react'

import { COMPANY, NAV } from '../company'
import { LogoRow } from './Logo'

type Props = {
  /** Sits over the photo below it instead of above the page. */
  overlay?: boolean
  /** Hides the quote button on the page it leads to. */
  hideQuote?: boolean
  /** The nav item for the page being shown. */
  current?: string
  onHome?: () => void
  onNavigate?: (id: string) => void
  onQuote?: () => void
}

export function SiteHeader({ overlay, hideQuote, current, onHome, onNavigate, onQuote }: Props) {
  const [open, setOpen] = useState(false)
  const go = (id: string) => {
    setOpen(false)
    onNavigate?.(id)
  }
  return (
    <header className={overlay ? 'fixed inset-x-0 top-0 z-30 border-b border-line bg-white lg:absolute lg:border-0 lg:bg-transparent' : 'sticky top-0 z-30 border-b border-line bg-white lg:relative'}>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-24 xl:px-12">
        <button type="button" onClick={onHome} aria-label="Chithila Transport, home" className="rounded-md">
          <LogoRow />
        </button>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === current ? 'page' : undefined}
              onClick={() => go(item.id)}
              className="rounded-md px-3 py-2 font-medium whitespace-nowrap text-ink decoration-blue decoration-2 underline-offset-8 hover:underline aria-[current]:underline"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a
            href={COMPANY.phoneHref}
            className={`items-center gap-2 font-display font-bold whitespace-nowrap text-ink transition-colors duration-150 hover:text-blue ${hideQuote ? 'hidden sm:flex' : 'hidden xl:flex'}`}
          >
            <PhoneIcon className="size-4 text-blue" aria-hidden />
            {COMPANY.phone}
          </a>
          {!hideQuote && (
            <button
              type="button"
              onClick={onQuote}
              className="hidden h-12 rounded-lg bg-blue px-6 font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97] sm:block"
            >
              Get a quote
            </button>
          )}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-lg text-navy lg:hidden"
          >
            {open ? <XIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-3 top-[calc(100%+8px)] max-h-[calc(100dvh-88px)] overflow-y-auto rounded-xl bg-white p-3 shadow-[0_20px_50px_rgba(1,43,91,0.2)] lg:hidden">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === current ? 'page' : undefined}
              onClick={() => go(item.id)}
              className="block w-full rounded-lg px-3 py-3 text-left text-lg font-medium hover:bg-mist aria-[current]:text-blue"
            >
              {item.label}
            </button>
          ))}
          <a
            href={COMPANY.phoneHref}
            className="mt-2 flex h-12 items-center justify-center gap-2 rounded-lg bg-navy font-semibold text-white"
          >
            <PhoneIcon className="size-4" aria-hidden />
            Call {COMPANY.phone}
          </a>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex h-12 items-center justify-center gap-2 rounded-lg border border-line font-semibold text-navy"
          >
            <MessageCircleIcon className="size-4" aria-hidden />
            WhatsApp {COMPANY.whatsapp}
          </a>
        </div>
      )}
    </header>
  )
}
