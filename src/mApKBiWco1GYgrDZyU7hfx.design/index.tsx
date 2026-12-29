import React, { useEffect, useRef, useState } from 'react'

import Home from '../fp6mKA9oX8eJ7CoELHJ1sB.screen'
import Services from '../gWHvF6UQL5QpzjHNSqsm6F.screen'
import GetAQuote from '../mf5QHedUkSpGTumXsMd2tH.screen'
import ContactUs from '../bBhfr5nZ6fX1xwbdbqxf6z.screen'
import { EMPTY_QUOTE, type QuoteDraft } from '../shared/quote'

const HOME = 'fp6mKA9oX8eJ7CoELHJ1sB'
const SERVICES = 'gWHvF6UQL5QpzjHNSqsm6F'
const QUOTE = 'mf5QHedUkSpGTumXsMd2tH'
const CONTACT = 'bBhfr5nZ6fX1xwbdbqxf6z'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function ChithilaTransport({ start }: { start?: string }) {
  const [page, setPage] = useState(() => start ?? HOME)
  const [section, setSection] = useState<string>()
  const [draft, setDraft] = useState<QuoteDraft>(EMPTY_QUOTE)
  const [progress, setProgress] = useState('default')
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  const open = (next: string, at?: string) => {
    clearTimeout(timer.current)
    setProgress('default')
    setSection(at)
    setPage(next)
    window.scrollTo(0, 0)
  }

  const navigate = (id: string) => {
    if (id === 'services') open(SERVICES)
    else if (id === 'contact') open(CONTACT)
    else open(HOME, id)
  }

  const quote = (next: Partial<QuoteDraft> = {}) => {
    setDraft({ ...EMPTY_QUOTE, ...next })
    open(QUOTE)
  }

  if (page === SERVICES) {
    return <Services section={section} onHome={() => open(HOME)} onNavigate={navigate} onQuote={quote} />
  }
  if (page === CONTACT) {
    return <ContactUs onHome={() => open(HOME)} onNavigate={navigate} onQuote={() => quote()} />
  }
  if (page === QUOTE) {
    return (
      <GetAQuote
        state={progress}
        {...draft}
        onHome={() => open(HOME)}
        onNavigate={navigate}
        onSubmit={() => {
          setProgress('sending')
          timer.current = setTimeout(() => {
            setProgress('sent')
            window.scrollTo(0, 0)
          }, 800)
        }}
      />
    )
  }
  return (
    <Home
      section={section}
      onQuote={quote}
      onNavigate={navigate}
      onOpenService={(id) => open(SERVICES, id)}
    />
  )
}
