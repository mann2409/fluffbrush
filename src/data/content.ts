import type {
  GalleryDog,
  TeamMember,
  Certification,
  TimelineEntry,
  Review,
  ContactCard,
  BusinessInfo,
} from '@/types'

// ─── Gallery ───────────────────────────────────────────────────────────────

export const GALLERY_DOGS: readonly GalleryDog[] = [
  {
    id: 'luna',
    name: 'Luna',
    breed: 'Goldendoodle',
    service: 'Full groom',
    beforeGradient: 'linear-gradient(135deg,#b0b0b0,#c8c8c8)',
    afterGradient: 'linear-gradient(135deg,#e8c4b0,#d4a898)',
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    breed: 'Jack Russell',
    service: 'De-shedding',
    beforeGradient: 'linear-gradient(135deg,#c8c070,#a8a050)',
    afterGradient: 'linear-gradient(135deg,#e8d890,#c8b870)',
  },
  {
    id: 'milo',
    name: 'Milo',
    breed: 'Shepherd mix',
    service: 'Full groom',
    beforeGradient: 'linear-gradient(135deg,#909090,#b0b0b0)',
    afterGradient: 'linear-gradient(135deg,#c0d8c0,#a0c0a8)',
  },
  {
    id: 'nala',
    name: 'Nala',
    breed: 'Standard Poodle',
    service: 'Puppy groom',
    beforeGradient: 'linear-gradient(135deg,#c8a890,#a88870)',
    afterGradient: 'linear-gradient(135deg,#e8c8a8,#c8a888)',
  },
  {
    id: 'cooper',
    name: 'Cooper',
    breed: 'Cockapoo',
    service: 'Bath & dry',
    beforeGradient: 'linear-gradient(135deg,#9898b8,#787898)',
    afterGradient: 'linear-gradient(135deg,#a8c8b8,#88a898)',
  },
  {
    id: 'daisy',
    name: 'Daisy',
    breed: 'Yorkie',
    service: 'Full groom',
    beforeGradient: 'linear-gradient(135deg,#888888,#a8a8a8)',
    afterGradient: 'linear-gradient(135deg,#b8d0c8,#98b8b0)',
  },
  {
    id: 'ranger',
    name: 'Ranger',
    breed: 'Aussie Shep',
    service: 'De-shedding',
    beforeGradient: 'linear-gradient(135deg,#c8c070,#a0a050)',
    afterGradient: 'linear-gradient(135deg,#d8e098,#b8c878)',
  },
  {
    id: 'mochi',
    name: 'Mochi',
    breed: 'Shih Tzu',
    service: 'Full groom',
    beforeGradient: 'linear-gradient(135deg,#d0a888,#b08868)',
    afterGradient: 'linear-gradient(135deg,#a8c8c0,#88a8a0)',
  },
] as const

// ─── Team ──────────────────────────────────────────────────────────────────

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'maya',
    name: 'Maya',
    role: 'Founder · master groomer',
    colorClass: 'team-color-1',
  },
  {
    id: 'jae',
    name: 'Jae',
    role: 'Senior groomer',
    colorClass: 'team-color-2',
  },
  {
    id: 'sam',
    name: 'Sam',
    role: 'Puppy specialist',
    colorClass: 'team-color-3',
  },
  {
    id: 'leo',
    name: 'Leo',
    role: 'Official greeter 🐾',
    colorClass: 'team-color-4',
  },
] as const

export const CERTIFICATIONS: readonly Certification[] = [
  {
    label: 'Fear-Free certified',
    detail: 'Every groomer on staff',
  },
  {
    label: 'AKC S.A.F.E. accredited',
    detail: 'Safe handling best practices',
  },
  {
    label: 'Pet Tech CPR trained',
    detail: 'Prepared for every moment',
  },
] as const

// ─── Timeline ──────────────────────────────────────────────────────────────

export const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    year: '2019',
    title: 'It started with Leo.',
    body: 'Maya adopted a scruffy, fearful rescue who hated every groomer in town. So she learned to do it herself.',
    variant: 'default',
  },
  {
    year: '2020',
    title: 'Home grooms for friends.',
    body: 'Word spread. Living room became a makeshift studio. Leo became the welcoming committee.',
    variant: 'default',
  },
  {
    year: '2022',
    title: 'Opened the shop.',
    body: 'A sunny storefront on Barker St, designed from the dog\'s point of view — calm, quiet, full of treats.',
    variant: 'default',
    hasImage: true,
  },
  {
    year: '2024',
    title: 'Team of four.',
    body: 'Jae, Sam, and eventually Noor joined — each bringing a specialty and a soft spot for anxious pups.',
    variant: 'default',
  },
  {
    year: 'today',
    title: '640+ happy pups later.',
    body: 'Still a small shop. Still doing it the slow, gentle way. Still booked out most Saturdays.',
    variant: 'highlight',
    cta: 'Book yours →',
  },
] as const

// ─── Reviews ───────────────────────────────────────────────────────────────

export const REVIEWS: readonly Review[] = [
  {
    id: 'priya',
    quote:
      'They treat Biscuit like their own dog. He used to hate the groomer — now he drags me to the door.',
    reviewerName: 'Priya K.',
    petDescription: 'and Biscuit, the terrier',
    rating: 5,
  },
] as const

// ─── Contact ───────────────────────────────────────────────────────────────

export const BUSINESS_INFO: BusinessInfo = {
  phone: '(503) 555-0123',
  address: ['123 Barker St', 'Portland, OR 97214'],
  hours: ['M–F 8a — 6p', 'Sat 9a — 5p · Sun closed'],
  parkingInfo: ['Free lot behind shop', 'Street parking on Barker'],
}

export const CONTACT_CARDS: readonly ContactCard[] = [
  {
    icon: '📍',
    title: 'Address',
    lines: BUSINESS_INFO.address,
  },
  {
    icon: '🕐',
    title: 'Hours',
    lines: BUSINESS_INFO.hours,
  },
  {
    icon: '🅿️',
    title: 'Parking',
    lines: BUSINESS_INFO.parkingInfo,
  },
] as const
