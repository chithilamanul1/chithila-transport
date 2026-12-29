import React from 'react'

const LOGO = 'https://cdn.magicpatterns.com/uploads/uDT3p1gW2tebMAZnef6QF9/image.png'

/** The logo's lorry beside its name, for the header where the stacked mark would be too small to read. */
export function LogoRow() {
  return (
    <span className="flex items-center gap-3 text-navy">
      <span className="relative block h-[42px] w-[64px] shrink-0 overflow-hidden">
        <img src={LOGO} alt="" className="absolute top-[-23px] left-[-28px] w-[120px] max-w-none" />
      </span>
      <span className="flex flex-col font-display leading-none">
        <span className="text-lg font-extrabold tracking-[0.02em]">CHITHILA</span>
        <span className="mt-1 text-[0.6875rem] font-semibold tracking-[0.17em]">TRANSPORT</span>
      </span>
    </span>
  )
}

/** The full stacked logo in white, for navy backgrounds. */
export function LogoWhite() {
  return (
    <span className="relative block h-[136px] w-[172px] overflow-hidden">
      <img
        src={LOGO}
        alt="Chithila Transport"
        className="absolute top-[-41px] left-[-25px] w-[220px] max-w-none brightness-0 invert"
      />
    </span>
  )
}
