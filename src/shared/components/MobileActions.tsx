import React from 'react'
import { MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { COMPANY } from '../company'

/** Keeps calling, WhatsApp and the quote form within thumb reach on a phone. */
export function MobileActions({ onQuote }: { onQuote?: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-[1fr_1fr_1.4fr] gap-2 border-t border-line bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-ink md:hidden">
      <a
        href={COMPANY.phoneHref}
        aria-label={`Call ${COMPANY.phone}`}
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-semibold text-navy active:bg-mist"
      >
        <PhoneIcon className="size-5" aria-hidden />
        Call
      </a>
      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp ${COMPANY.whatsapp}`}
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-semibold text-navy active:bg-mist"
      >
        <MessageCircleIcon className="size-5" aria-hidden />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={onQuote}
        className="h-13 rounded-xl bg-blue px-3 font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong active:scale-[0.97] active:bg-blue-deep"
      >
        Get a quote
      </button>
    </div>
  )
}
