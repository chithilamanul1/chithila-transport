import type { VehicleId } from './quote'

export type Service = {
  id: string
  /** Also the value the quote form uses for it. */
  title: string
  short: string
  body: string
  points: string[]
  vehicles: VehicleId[]
  action: string
  image: string
  alt: string
  /** Keeps the subject in view when the photo is cropped. */
  crop: string
}

const PHOTOS = 'https://cdn.magicpatterns.com/patterns/generated-images'

export const SERVICES: Service[] = [
  {
    id: 'house-moving',
    title: 'House Shifting & Home Removals',
    short: 'Sri Lanka’s #1 house shifting service. Furniture, almirahs, fridges, and household items loaded, transported, and carried into your new rooms with care.',
    body: 'Moving to a new home is effortless with Chithila Transport. Whether you need local house shifting near Seeduwa, Negombo, Ja-Ela, Gampaha, or intercity relocation across Sri Lanka, our courteous crew handles furniture lifting, careful loading, and room-by-room unloading.',
    points: [
      'Full house shifting & household items moving',
      'Careful crew to load, unload & place furniture',
      'Local house removals & islandwide relocation',
      'Transparent house removal costs agreed upfront',
    ],
    vehicles: ['isuzu-10', 'isuzu-14', 'isuzu-16'],
    action: 'Quote my house move',
    image: `${PHOTOS}/5b69dc0d-f13b-40d9-9475-1328c9428c09.jpg`,
    alt: 'Professional house shifting crew moving furniture and boxes into a navy lorry in Sri Lanka',
    crop: 'object-[60%_65%]',
  },
  {
    id: 'office-moving',
    title: 'Office Movers & Corporate Relocation',
    short: 'Commercial office movers for desks, cubicles, filing cabinets, and IT equipment, planned around your working hours with zero business downtime.',
    body: 'We are Sri Lanka’s trusted commercial office moving company. Our experienced office movers transport desks, chairs, cubicles, conference tables, computers, and files safely. We schedule after-hours and weekend office relocation so your team can walk into their new office ready to work.',
    points: [
      'Cubicle movers, office desks & conference setups',
      'IT equipment, computers & confidential file handling',
      'Weekend & evening office relocation with zero downtime',
      'One fixed corporate moving price agreed in advance',
    ],
    vehicles: ['isuzu-14', 'isuzu-16', 'container-20'],
    action: 'Quote my office move',
    image: `${PHOTOS}/f4ac9c3e-9665-44b7-b5d4-cafceafb7e7d.jpg`,
    alt: 'Office moving company crew wheeling wrapped desks and ergonomic chairs beside a commercial lorry',
    crop: 'object-[55%_65%]',
  },
  {
    id: 'modular-moving',
    title: 'Mobile Home & Cabin Structure Movers',
    short: 'Specialized transport for mobile site offices, prefabricated cabins, modular units, and 20 ft / 40 ft container structures across Sri Lanka.',
    body: 'Need mobile home movers, prefab cabin relocation, or modular structure transport? Chithila Transport provides specialized heavy-duty lorry and container carrier transport for mobile construction offices, portable cabins, security booths, and container homes with secure tie-down and safe transit.',
    points: [
      'Prefabricated site cabins, portable offices & security booths',
      '20 ft & 40 ft container haulage and modular structures',
      'Heavy trailer transport with verified experienced drivers',
      'Door-to-door site relocation across all Sri Lankan districts',
    ],
    vehicles: ['isuzu-16', 'container-20', 'container-40'],
    action: 'Quote mobile structure transport',
    image: `${PHOTOS}/5eec399f-0a8c-4bdf-89e7-9a26910d682f.jpg`,
    alt: 'Heavy container and mobile structure transport carrier on Sri Lanka highway',
    crop: 'object-[50%_60%]',
  },
  {
    id: 'transport-services',
    title: 'Small Removals & Household Transport',
    short: 'Single items, appliances, room shifting, or student moves. Hire a Dimo Batta or 10.5 ft Isuzu with driver at low cost.',
    body: 'Looking for cheap house removals, single-item furniture transport, or room shifting? Hire our Dimo Batta or 10.5 ft Isuzu lorry for fast local transport. Send a refrigerator, washing machine, sofa, or a few cartons across town without paying for empty lorry space.',
    points: [
      'Small removals, student moving & room shifting',
      'Single furniture pieces & home appliance transport',
      'Affordable Dimo Batta hire for quick local trips',
      '15–30 minute dispatch across Gampaha & Colombo',
    ],
    vehicles: ['batta', 'isuzu-10', 'isuzu-14'],
    action: 'Quote small removal',
    image: `${PHOTOS}/6771ebcb-48e0-4638-9b8e-55247523a889.jpg`,
    alt: 'Dimo Batta and small lorry transport service for household items and small removals',
    crop: 'object-[50%_55%]',
  },
  {
    id: 'company-transport',
    title: 'Commercial Logistics & Fleet Haulage',
    short: 'Warehouse stock, factory deliveries, and supply chain shipments as single runs or regular contracts up to 40 ft loads.',
    body: 'We carry commercial stock and shipments for businesses across Sri Lanka: warehouse to retail showroom, factory to Colombo Port, or supplier to project site. Book a single haulage run or establish an affordable ongoing commercial transport contract.',
    points: [
      'Single runs or scheduled commercial transport contracts',
      '20 ft and 40 ft container haulage & palletized freight',
      'Enclosed weatherproof bodies & safe tie-down rigging',
      'Direct islandwide coverage to ports and industrial zones',
    ],
    vehicles: ['isuzu-16', 'container-20', 'container-40'],
    action: 'Quote commercial logistics',
    image: `${PHOTOS}/7b5f7a68-ebce-4846-931f-44ab5ff31554.jpg`,
    alt: 'Commercial logistics loading dock with pallets and cartons being loaded into an Isuzu transport lorry',
    crop: 'origin-[60%_100%] scale-[1.4]',
  },
]
