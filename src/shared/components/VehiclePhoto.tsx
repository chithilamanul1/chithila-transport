import React from 'react'

import type { Vehicle } from '../vehicles'

/** The vehicle's photo cropped to the vehicle itself. Fills its parent's width. */
export function VehiclePhoto({ vehicle, alt = '' }: { vehicle: Vehicle; alt?: string }) {
  const { photo } = vehicle
  const { left, width, top, height } = cropOf(vehicle)
  return (
    <span
      className={`relative block w-full overflow-hidden ${photo.flip ? '-scale-x-100' : ''}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img
        src={photo.src}
        alt={alt}
        className="absolute max-w-none brightness-[1.08]"
        style={{
          width: `${(photo.width / width) * 100}%`,
          left: `${(-left / width) * 100}%`,
          top: `${(-top / height) * 100}%`,
        }}
      />
    </span>
  )
}

/** Where the cargo box sits across the cropped photo, as percentages. */
export function cargoSpan(vehicle: Vehicle) {
  const { photo } = vehicle
  const { left, width } = cropOf(vehicle)
  const start = photo.flip ? left + width - photo.boxRight : photo.boxLeft - left
  return { left: (start / width) * 100, width: ((photo.boxRight - photo.boxLeft) / width) * 100 }
}

function cropOf({ photo }: Vehicle) {
  const side = 24
  const above = 8
  const shadow = 26
  return {
    left: photo.left - side,
    width: photo.right - photo.left + side * 2,
    top: photo.top - above,
    height: photo.bottom - photo.top + above + shadow,
  }
}
