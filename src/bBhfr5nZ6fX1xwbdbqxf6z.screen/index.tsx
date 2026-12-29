import React, { useState } from 'react'
import { MailIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { COMPANY } from '../shared/company'
import { Field } from '../shared/components/Field'
import { SiteHeader } from '../shared/components/SiteHeader'
import { SiteFooter } from '../shared/components/SiteFooter'

type Props = Partial<typeof args> & {
  onHome?: () => void
  onNavigate?: (id: string) => void
  onQuote?: () => void
}

export default function ContactUs(props: Props) {
  const { state, intro, onHome, onNavigate, onQuote } = { ...args, ...props }
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [tried, setTried] = useState(false)
  const missing = (tried || state === 'errors') && !message.trim()
  const text = encodeURIComponent(
    [name.trim() && `Hello, this is ${name.trim()}.`, message.trim()].filter(Boolean).join('\n\n')
  )

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader current="contact" onHome={onHome} onNavigate={onNavigate} onQuote={onQuote} />
      <main className="mx-auto grid w-full max-w-[1280px] flex-1 items-start gap-10 px-5 pt-9 pb-14 sm:gap-14 sm:pt-12 sm:pb-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:pt-20 lg:pb-28 xl:px-12">
        <div className="lg:col-span-7">
          <h1 className="text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl">Contact us</h1>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">{intro}</p>
          <div className="mt-10 border-t border-line">
            <a
              href={COMPANY.phoneHref}
              className="flex items-center justify-between gap-4 border-b border-line py-6 transition-colors duration-150 hover:text-blue"
            >
              <span>
                <span className="block text-muted">Call us</span>
                <span className="mt-1 block font-display text-3xl font-bold tracking-[-0.03em] whitespace-nowrap sm:text-5xl">
                  {COMPANY.phone}
                </span>
              </span>
              <PhoneIcon className="size-7 shrink-0 text-blue" aria-hidden />
            </a>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-4 border-b border-line py-6 transition-colors duration-150 hover:text-blue"
            >
              <span>
                <span className="block text-muted">WhatsApp</span>
                <span className="mt-1 block font-display text-3xl font-bold tracking-[-0.03em] whitespace-nowrap sm:text-5xl">
                  {COMPANY.whatsapp}
                </span>
              </span>
              <MessageCircleIcon className="size-7 shrink-0 text-blue" aria-hidden />
            </a>
          </div>
          <dl className="mt-8 grid gap-x-10 gap-y-6 text-lg sm:grid-cols-2">
            <div>
              <dt className="text-base text-muted">Second line</dt>
              <dd className="mt-1 font-semibold">
                <a href={COMPANY.secondPhoneHref} className="inline-block py-1.5 underline-offset-4 hover:text-blue hover:underline">
                  {COMPANY.secondPhone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-base text-muted">Email</dt>
              {COMPANY.emails.map((email) => (
                <dd key={email} className="mt-1 font-semibold">
                  <a href={`mailto:${email}`} className="inline-block py-1.5 break-words underline-offset-4 hover:text-blue hover:underline">
                    {email}
                  </a>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-base text-muted">Open</dt>
              <dd className="mt-1 font-semibold">{COMPANY.hours}</dd>
            </div>
            <div>
              <dt className="text-base text-muted">Based in</dt>
              <dd className="mt-1 font-semibold">{COMPANY.base}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-base text-muted">Who we are</dt>
              <dd className="mt-1 font-semibold">{COMPANY.standing}</dd>
            </div>
          </dl>
        </div>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            setTried(true)
            if (message.trim()) window.open(`${COMPANY.whatsappHref}?text=${text}`, '_blank', 'noopener')
            else document.getElementById('message')?.focus()
          }}
          className="rounded-2xl bg-mist p-6 sm:p-8 lg:col-span-5"
        >
          <h2 className="text-2xl font-bold tracking-[-0.02em]">Write to us</h2>
          <p className="mt-2 text-muted">Your message opens in WhatsApp, ready for you to send.</p>
          <div className="mt-6 space-y-5">
            <Field id="name" label="Name" autoComplete="name" value={name} onChange={setName} />
            <div>
              <label htmlFor="message" className="mb-2 block font-medium">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="What do you need moved, and when?"
                aria-invalid={missing}
                aria-describedby={missing ? 'message-error' : undefined}
                className={`block w-full resize-y rounded-xl border bg-white px-4 py-3.5 text-lg transition-colors duration-150 placeholder:text-muted ${missing ? 'border-danger' : 'border-line hover:border-navy'}`}
              />
              {missing && (
                <p id="message-error" className="mt-2 text-danger">
                  Write a message first.
                </p>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-blue px-6 text-lg font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-150 ease-strong hover:bg-blue-deep active:scale-[0.97]"
          >
            <MessageCircleIcon className="size-5" aria-hidden />
            Continue in WhatsApp
          </button>
          <a
            href={`mailto:${COMPANY.emails[0]}?subject=${encodeURIComponent('Website enquiry')}&body=${text}`}
            className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl font-semibold text-navy underline-offset-4 hover:underline"
          >
            <MailIcon className="size-4" aria-hidden />
            Send as an email instead
          </a>
        </form>
      </main>
      <SiteFooter compact onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'default',
  intro: 'Calling is quickest. If you would rather send photos of the load, use WhatsApp.',
}

export const argTypes = {
  state: { control: 'radio', options: ['default', 'errors'] },
  intro: { control: 'text' },
}
