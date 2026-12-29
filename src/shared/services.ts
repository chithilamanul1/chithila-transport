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
    title: 'House Moving',
    short: 'We load the furniture, drive it and carry it in at the other end. Tell us the floor and we bring enough hands.',
    body: 'Moving out is tiring enough without lifting an almirah down the stairs. Our crew loads everything, drives it to the new place and carries it into the rooms you choose.',
    points: ['Furniture, fridges and boxes in one trip', 'A crew to load and unload', 'Anywhere in Sri Lanka'],
    vehicles: ['isuzu-10', 'isuzu-14', 'isuzu-16'],
    action: 'Quote my house move',
    image: `${PHOTOS}/5b69dc0d-f13b-40d9-9475-1328c9428c09.jpg`,
    alt: 'Two crew members lifting a wrapped armchair into a navy lorry',
    crop: 'object-[60%_65%]',
  },
  {
    id: 'office-moving',
    title: 'Office Moving',
    short: 'Desks, chairs, files and computers moved together, on a day that suits your team.',
    body: 'We move desks, chairs, files and computers together, so your team can sit down and start again. Tell us when the office is closed and we will plan the move around it.',
    points: ['Desks, cabinets and equipment', 'Planned around your working hours', 'One price agreed before the day'],
    vehicles: ['isuzu-14', 'isuzu-16', 'container-20'],
    action: 'Quote my office move',
    image: `${PHOTOS}/f4ac9c3e-9665-44b7-b5d4-cafceafb7e7d.jpg`,
    alt: 'Two crew members wheeling a wrapped desk and office chairs beside a lorry',
    crop: 'object-[55%_65%]',
  },
  {
    id: 'transport-services',
    title: 'Transport Services',
    short: 'Hire a vehicle and driver for a single trip, from a few boxes in a Dimo Batta to a full lorry.',
    body: 'Hire a vehicle and driver for a single trip. Send a few boxes across town in the Dimo Batta, or fill an Isuzu with goods for the other side of the island.',
    points: ['Small jobs and single items', 'Goods, produce and materials', 'Short trips or long distance'],
    vehicles: ['batta', 'isuzu-10', 'isuzu-14'],
    action: 'Quote a trip',
    image: `${PHOTOS}/6771ebcb-48e0-4638-9b8e-55247523a889.jpg`,
    alt: 'A driver tying down sacks and crates in the back of a small navy truck',
    crop: 'object-[50%_55%]',
  },
  {
    id: 'company-transport',
    title: 'Company Transport',
    short: 'Stock and shipments for your business, as a single run or a regular one, up to a 40 ft container.',
    body: 'We carry stock and shipments for businesses: warehouse to shop, factory to port, or supplier to site. Book a single run, or talk to us about a regular one.',
    points: ['Single runs or regular trips', '20 ft and 40 ft containers', 'Pallets, cartons and bulk goods'],
    vehicles: ['isuzu-16', 'container-20', 'container-40'],
    action: 'Quote company transport',
    image: `${PHOTOS}/7b5f7a68-ebce-4846-931f-44ab5ff31554.jpg`,
    alt: 'A pallet of cartons being moved into a lorry at a loading dock',
    crop: 'origin-[60%_100%] scale-[1.4]',
  },
]
