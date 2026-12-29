import React from 'react'
import { MessageCircleIcon } from 'lucide-react'

import { COMPANY, NAV } from '../company'
import { LogoWhite } from './Logo'
import { MobileActions } from './MobileActions'

type Props = {
  /** Leaves out the call to action, on the page that already is one. */
  compact?: boolean
  onNavigate?: (id: string) => void
  onQuote?: () => void
}

export function SiteFooter({ compact, onNavigate, onQuote }: Props) {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className={`mx-auto max-w-[1280px] px-5 sm:px-8 xl:px-12 ${compact ? 'pb-8' : 'pt-14 pb-28 md:pb-8 lg:pt-24'}`}>
        {!compact && <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-2xl font-light tracking-[-0.02em] sm:text-3xl">
              Need a lorry? <b className="font-bold">Call us.</b>
            </h2>
            <a
              href={COMPANY.phoneHref}
              className="mt-3 block font-display text-[2.5rem] leading-tight font-bold tracking-[-0.03em] whitespace-nowrap underline-offset-8 hover:underline sm:text-6xl lg:text-7xl"
            >
              {COMPANY.phone}
            </a>
            <p className="mt-4 text-lg text-pale">
              Or call{' '}
              <a
                href={COMPANY.secondPhoneHref}
                className="font-semibold whitespace-nowrap text-white underline-offset-4 hover:underline"
              >
                {COMPANY.secondPhone}
              </a>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onQuote}
              className="h-14 rounded-xl bg-white whitespace-nowrap px-7 text-lg font-semibold text-navy transition-[background-color,transform] duration-150 ease-strong hover:bg-mist focus-visible:outline-white active:scale-[0.97]"
            >
              Get a quote online
            </button>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 items-center justify-center gap-2 rounded-xl border border-pale/50 px-7 text-lg font-semibold whitespace-nowrap transition-colors duration-150 hover:border-white focus-visible:outline-white"
            >
              <MessageCircleIcon className="size-5" aria-hidden />
              WhatsApp {COMPANY.whatsapp}
            </a>
            </div>
          </div>
          <LogoWhite />
        </div>}
        <div className={`flex flex-col gap-6 pt-8 lg:flex-row lg:items-center lg:justify-between ${compact ? '' : 'mt-16 border-t border-navy-soft'}`}>
          <ul className="flex flex-col gap-2 text-pale sm:flex-row sm:flex-wrap sm:gap-x-8">
            <li>{COMPANY.standing}</li>
            <li>{COMPANY.hours}</li>
            <li>{COMPANY.base}</li>
            {COMPANY.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="inline-block py-2 underline-offset-4 hover:text-white hover:underline sm:py-0">
                  {email}
                </a>
              </li>
            ))}
          </ul>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate?.(item.id)}
                className="py-2.5 whitespace-nowrap text-pale underline-offset-4 hover:text-white hover:underline"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      {!compact && <MobileActions onQuote={onQuote} />}
    </footer>
  )
}
