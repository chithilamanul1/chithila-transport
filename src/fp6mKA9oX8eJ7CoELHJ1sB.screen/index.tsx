import React, { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'

import { SiteHeader } from '../shared/components/SiteHeader'
import { SiteFooter } from '../shared/components/SiteFooter'
import { scrollToSection } from '../shared/scrollToSection'
import type { QuoteDraft } from '../shared/quote'
import { QuoteBar } from './components/QuoteBar'
import { TrustStrip } from './components/TrustStrip'
import { Services } from './components/Services'
import { Fleet } from './components/Fleet'
import { Locations } from './components/Locations'
import { KeywordDirectory } from './components/KeywordDirectory'
import { Routes } from './components/Routes'
import { HowItWorks } from './components/HowItWorks'
import { FAQ } from './components/FAQ'

type Props = Partial<typeof args> & {
  /** Section to open on, when arriving from another page. */
  section?: string
  onQuote?: (draft: Partial<QuoteDraft>) => void
  /** Opens a page of its own: 'services' or 'contact'. */
  onNavigate?: (id: string) => void
  onOpenService?: (id: string) => void
}

export default function Home(props: Props) {
  const { intro, fleetOpensOn, section, onQuote, onNavigate, onOpenService } = { ...args, ...props }
  const go = (id: string) => {
    if (onNavigate && (id === 'services' || id === 'contact')) onNavigate(id)
    else scrollToSection(id)
  }

  useEffect(() => {
    if (section) scrollToSection(section, false)
  }, [section])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-full bg-white">
        <div className="relative bg-white">
          <SiteHeader overlay onNavigate={go} onQuote={() => onQuote?.({})} />
          <section className="relative flex flex-col overflow-hidden lg:block lg:h-[clamp(620px,56vw,900px)]">
            <img
              src="https://cdn.magicpatterns.com/patterns/generated-images/987236f3-1e1c-48c3-9489-f91f773614e1.jpg"
              alt="Chithila Transport navy lorry on a Sri Lanka road serving Seeduwa, Negombo, Ja-Ela, Gampaha and Colombo"
              className="order-2 -mt-16 aspect-[4/3] w-full object-cover object-[92%_100%] [mask-image:linear-gradient(to_bottom,transparent,black_30%)] sm:-mt-28 sm:aspect-video lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:h-full lg:object-[0%_60%] lg:[mask-image:none]"
            />
            <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-24 sm:pt-32 sm:px-8 lg:pt-[clamp(8.5rem,13vw,13rem)] xl:px-12">
              <div className="lg:max-w-[48%]">
                <h1 className="text-[2rem] leading-[1.2] font-light tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.15] lg:text-[2.5rem] xl:text-[2.875rem]">
                  <b className="font-bold">Lorry hire</b> and <b className="font-bold">house moving</b> in <b className="font-bold">Seeduwa, Negombo, Ja-Ela, Gampaha</b> &amp; anywhere in Sri Lanka.
                </h1>
                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink/80">{intro}</p>
              </div>
            </div>
          </section>
          <div className="relative z-20 mx-auto -mt-8 max-w-[1280px] px-5 sm:px-8 lg:-mt-14 xl:px-12">
            <QuoteBar onQuote={onQuote} />
          </div>
        </div>
        <TrustStrip />
        <Services onOpenService={onOpenService} />
        <Fleet key={fleetOpensOn} opensOn={fleetOpensOn} onQuote={onQuote} />
        <Locations onQuote={onQuote} />
        <KeywordDirectory onQuote={onQuote} />
        <Routes onQuote={onQuote} />
        <HowItWorks />
        <FAQ onQuote={onQuote} />
        <SiteFooter onNavigate={go} onQuote={() => onQuote?.({})} />
      </div>
    </MotionConfig>
  )
}

export const args = {
  intro: 'Sri Lanka’s #1 transport service. One call gets you the right lorry, a careful crew and a price agreed before we load.',
  fleetOpensOn: 'isuzu-14',
}

export const argTypes = {
  intro: { control: 'text' },
  fleetOpensOn: {
    control: 'select',
    options: ['batta', 'isuzu-10', 'isuzu-14', 'isuzu-16', 'container-20', 'container-40'],
  },
}
