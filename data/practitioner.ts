export const practitioner = {
  name: 'Pauline Dufour',
  title: 'Ostéopathe D.O.',
  rpps: '10010641297',
  diploma: {
    year: 2020,
    label: "Diplôme d'Ostéopathe (D.O.)",
    school: "Institut Supérieur d'Ostéopathie du Grand Montpellier (ISOGM-IFBO)",
    city: 'Béziers',
  },
  languages: ['Français', 'Anglais'],
  phone: '06 72 94 97 44',
  phoneE164: '+33672949744',
  doctolib: 'https://www.doctolib.fr/osteopathe/le-cres/pauline-dufour',
} as const

export const cabinet = {
  address: '5 Avenue des Chasseurs',
  zip: '34920',
  city: 'Le Crès',
  department: 'Hérault',
  region: 'Occitanie',
  floor: '1er étage avec ascenseur',
  access: {
    entrance: 'Entrée accessible',
    parking: 'Parking gratuit',
  },
  coordinates: {
    lat: 43.6357,
    lng: 3.9271,
  },
} as const

export interface DaySchedule {
  open: string
  close: string
  break?: { from: string; to: string }
}

export const schedule: Record<string, DaySchedule | null> = {
  monday:    { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  tuesday:   { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  wednesday: { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  thursday:  { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  friday:    { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  saturday:  null, // À confirmer avec Pauline
  sunday:    null,
}

export const DAY_LABELS: Record<string, string> = {
  monday: 'Lundi',
  tuesday: 'Mardi',
  wednesday: 'Mercredi',
  thursday: 'Jeudi',
  friday: 'Vendredi',
  saturday: 'Samedi',
  sunday: 'Dimanche',
}

export interface PricingItem {
  label: string
  price: number
  currency: string
}

export const pricing: PricingItem[] = [
  { label: 'Consultation Adulte', price: 60, currency: 'EUR' },
  { label: 'Consultation Enfant (moins de 12 ans)', price: 50, currency: 'EUR' },
]

export const paymentMethods = ['Espèces', 'Chèques'] as const

export const trainings = [
  { year: 2022, label: 'De la naissance à la marche 2.0', org: 'Formation Berlioz' },
  { year: 2021, label: 'Orthoposturodontie', org: 'SOOF' },
  { year: 2020, label: 'Ostéopathie Périnatale Femme enceinte', org: 'IFFCO' },
  { year: 2020, label: 'Ostéopathie Équine / Canine', org: "Académie Européenne d'ostéopathie équine et canine" },
  { year: 2019, label: 'Ostéopathie du Nourrisson', org: 'IFFCO' },
] as const

export const experiences = [
  { from: 2020, to: null as null, role: 'Cabinet', location: 'Saint-Jean-de-Védas' },
  { from: 2021, to: 2022, role: 'Cabinet', location: 'Castelnau-le-Lez' },
  { from: 2019, to: 2020, role: 'Praticienne', location: 'Centre Hospitalier de Béziers' },
] as const

export const publications = [
  {
    year: 2020,
    type: 'Mémoire',
    title: "Apport de la rééducation des chaînes musculaires par l'oculo-céphalogyrie pour le traitement des cervicalgies",
  },
] as const

export const siteUrl = 'https://paulinedufour-osteopathe.fr'
