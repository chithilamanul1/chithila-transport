import React, { useEffect, useRef, useState } from 'react'

import Home from './fp6mKA9oX8eJ7CoELHJ1sB.screen'
import Services from './gWHvF6UQL5QpzjHNSqsm6F.screen'
import GetAQuote from './mf5QHedUkSpGTumXsMd2tH.screen'
import ContactUs from './bBhfr5nZ6fX1xwbdbqxf6z.screen'
import { EMPTY_QUOTE, type QuoteDraft } from './shared/quote'
import { scrollToSection } from './shared/scrollToSection'

const HOME = 'home'
const SERVICES = 'services'
const QUOTE = 'quote'
const CONTACT = 'contact'

function getInitialState(): { page: string; section?: string } {
  if (typeof window === 'undefined') return { page: HOME }
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase().replace('#', '')

  if (path.includes('services') || hash === 'services') return { page: SERVICES }
  if (path.includes('contact') || hash === 'contact') return { page: CONTACT }
  if (path.includes('quote') || hash === 'quote') return { page: QUOTE }

  if (hash) return { page: HOME, section: hash }
  return { page: HOME }
}

export default function App() {
  const initial = getInitialState()
  const [page, setPage] = useState<string>(initial.page)
  const [section, setSection] = useState<string | undefined>(initial.section)
  const [draft, setDraft] = useState<QuoteDraft>(EMPTY_QUOTE)
  const [progress, setProgress] = useState<'default' | 'sending' | 'sent'>('default')
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    const handlePopState = () => {
      const state = getInitialState()
      setPage(state.page)
      setSection(state.section)
      if (state.section) {
        setTimeout(() => scrollToSection(state.section!, false), 50)
      }
    }

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
      clearTimeout(timer.current)
    }
  }, [])

  const open = (next: string, at?: string) => {
    clearTimeout(timer.current)
    setProgress('default')
    setSection(at)
    setPage(next)

    if (next === HOME && at) {
      window.history.pushState(null, '', `#${at}`)
      setTimeout(() => scrollToSection(at, true), 50)
    } else if (next === SERVICES) {
      window.history.pushState(null, '', '#services')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (next === CONTACT) {
      window.history.pushState(null, '', '#contact')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (next === QUOTE) {
      window.history.pushState(null, '', '#quote')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.history.pushState(null, '', window.location.pathname)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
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
    return (
      <Services
        section={section}
        onHome={() => open(HOME)}
        onNavigate={navigate}
        onQuote={quote}
      />
    )
  }

  if (page === CONTACT) {
    return (
      <ContactUs
        onHome={() => open(HOME)}
        onNavigate={navigate}
        onQuote={() => quote()}
      />
    )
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
            window.scrollTo({ top: 0, behavior: 'smooth' })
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
