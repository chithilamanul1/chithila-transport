export type VehicleId =
  | 'batta'
  | 'isuzu-10'
  | 'isuzu-14'
  | 'isuzu-16'
  | 'container-20'
  | 'container-40'

export type QuoteDraft = {
  from: string
  to: string
  vehicle: string
  load: string
}

export const EMPTY_QUOTE: QuoteDraft = { from: 'Seeduwa', to: '', vehicle: 'isuzu-14', load: '' }

export const CITIES = [
  // Priority Local Hubs & Major Commercial Cities
  'Seeduwa',
  'Negombo',
  'Ja-Ela',
  'Gampaha',
  'Katunayake',
  'Wattala',
  'Kandana',
  'Kelaniya',
  'Minuwangoda',
  'Ragama',
  'Kiribathgoda',
  'Kadawatha',
  'Divulapitiya',
  'Nittambuwa',
  'Miriswatta',
  'Yakkala',
  'Colombo',
  'Dehiwala',
  'Mount Lavinia',
  'Moratuwa',
  'Kotte',
  'Maharagama',
  'Kaduwela',
  'Homagama',
  'Malabe',
  'Battaramulla',
  'Kandy',
  'Kurunegala',
  'Galle',
  'Matara',
  'Kalutara',
  'Panadura',
  'Chilaw',
  'Puttalam',
  'Anuradhapura',
  'Polonnaruwa',
  'Ratnapura',
  'Kegalle',
  'Badulla',
  'Bandarawela',
  'Nuwara Eliya',
  'Trincomalee',
  'Batticaloa',
  'Ampara',
  'Jaffna',
  'Vavuniya',
  'Mannar',
  'Kilinochchi',
  'Mullaitivu',
  'Hambantota',
  'Matale',
  'Monaragala',
]

export const LOADS = [
  'House Moving',
  'Office Moving',
  'Transport Services',
  'Company Transport',
  'Heavy Machinery & Equipment',
  'Container Haulage (20ft / 40ft)',
  'Something else',
]
