import type { VehicleId } from './quote'

export type Vehicle = {
  id: VehicleId
  name: string
  /** Cargo length, where there is one to quote. */
  length?: string
  suits: string
  summary: string
  /** Share of the stage width, so the vehicles read as smaller and larger. */
  scale: number
  photo: {
    src: string
    width: number
    height: number
    /** Edges of the vehicle in the photo, in its own pixels. */
    left: number
    right: number
    top: number
    bottom: number
    /** Edges of the cargo box, in the same pixels. */
    boxLeft: number
    boxRight: number
    /** The photo faces left, so mirror it to match the rest. */
    flip?: boolean
  }
}

const PHOTOS = 'https://cdn.magicpatterns.com/patterns/generated-images'

export const VEHICLES: Vehicle[] = [
  {
    id: 'batta',
    name: 'Dimo Batta',
    suits: 'Small jobs and short trips',
    summary: 'For small work: a fridge, a few boxes or a quick shop delivery. You do not pay for space you will not use.',
    scale: 42,
    photo: { src: `${PHOTOS}/6fcc642c-c17f-483b-9b79-c60bf97f9c8e.jpg`, width: 1200, height: 896, left: 151, right: 1083, top: 263, bottom: 724, boxLeft: 151, boxRight: 715 },
  },
  {
    id: 'isuzu-10',
    name: 'Isuzu 10.5 ft',
    length: '10.5 ft',
    suits: 'A room or two, shop deliveries',
    summary: 'The smallest of our Isuzu lorries. A closed box keeps your things dry, and it still fits down a narrow lane.',
    scale: 52,
    photo: { src: `${PHOTOS}/5efb36ab-8e6f-4405-9f37-7c6b383ce5ff.jpg`, width: 1200, height: 896, left: 122, right: 1079, top: 232, bottom: 689, boxLeft: 131, boxRight: 810 },
  },
  {
    id: 'isuzu-14',
    name: 'Isuzu 14.5 ft',
    length: '14.5 ft',
    suits: 'House moves, business deliveries',
    summary: 'A good middle size for moving house or stocking a shop, with room for furniture and boxes together.',
    scale: 64,
    photo: { src: `${PHOTOS}/2c1d6063-9e7d-4158-80de-64c54d6a3a77.jpg`, width: 1200, height: 896, left: 90, right: 1112, top: 254, bottom: 657, boxLeft: 97, boxRight: 851 },
  },
  {
    id: 'isuzu-16',
    name: 'Isuzu 16.5 ft',
    length: '16.5 ft',
    suits: 'Larger homes, offices, bulk goods',
    summary: 'Our longest Isuzu. Choose it for a bigger household, an office move or a heavier run of stock.',
    scale: 72,
    photo: { src: `${PHOTOS}/87de1ca3-bd29-4e49-8790-97cb2b9d4df4.jpg`, width: 1200, height: 896, left: 78, right: 1129, top: 221, bottom: 675, boxLeft: 343, boxRight: 1112, flip: true },
  },
  {
    id: 'container-20',
    name: '20 ft container',
    length: '20 ft',
    suits: 'Factory loads, imports and exports',
    summary: 'A standard steel container for factory loads and port work, closed and locked for the whole trip.',
    scale: 82,
    photo: { src: `${PHOTOS}/5eec399f-0a8c-4bdf-89e7-9a26910d682f.jpg`, width: 1200, height: 896, left: 131, right: 1079, top: 257, bottom: 638, boxLeft: 133, boxRight: 856 },
  },
  {
    id: 'container-40',
    name: '40 ft container',
    length: '40 ft',
    suits: 'Full loads and large shipments',
    summary: 'The biggest we run, with twice the length of the 20 ft. Check that both ends have room for it to turn.',
    scale: 100,
    photo: { src: `${PHOTOS}/6d971c44-b99f-4488-9c35-3d3431850a9f.jpg`, width: 1376, height: 768, left: 86, right: 1300, top: 265, bottom: 541, boxLeft: 88, boxRight: 981 },
  },
]

export function findVehicle(id: string): Vehicle {
  return VEHICLES.find((vehicle) => vehicle.id === id) ?? VEHICLES[2]
}
