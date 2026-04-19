// ─── Navigation ────────────────────────────────────────────────────────────

export type PageId =
  | 'home'
  | 'services'
  | 'booking'
  | 'pricing'
  | 'gallery'
  | 'about'
  | 'contact'

// ─── Services ──────────────────────────────────────────────────────────────

export type ServiceId =
  | 'full-grooming'
  | 'bath-blow-dry'
  | 'nail-trim'
  | 'de-shedding'
  | 'ear-cleaning'
  | 'puppy-grooming'

export interface Service {
  readonly id: ServiceId
  readonly name: string
  readonly tagline: string
  readonly description: string
  readonly durationMinutes: number
  readonly basePrice: number
  readonly icon: string
  readonly colorClass: string
}

// ─── Dog sizing ────────────────────────────────────────────────────────────

export type DogSize = 'small' | 'medium' | 'large'

export interface DogSizeOption {
  readonly id: DogSize
  readonly label: string
  readonly weightRange: string
  readonly emoji: string
  /** Multiplier applied to base service price */
  readonly priceMultiplier: number
}

// ─── Coat condition ────────────────────────────────────────────────────────

export type CoatConditionId = 'good' | 'matted' | 'heavy-shed'

export interface CoatCondition {
  readonly id: CoatConditionId
  readonly label: string
  readonly note: string
  /** Percentage surcharge (0–100) */
  readonly surchargePct: number
}

// ─── Pricing estimate ──────────────────────────────────────────────────────

export interface PricingSelection {
  dogSize: DogSize
  selectedServiceIds: Set<ServiceId>
  coatCondition: CoatConditionId
}

export interface PriceLineItem {
  readonly label: string
  readonly amount: number
}

export interface PriceEstimate {
  readonly lines: PriceLineItem[]
  readonly surchargeLabel: string | null
  readonly surchargePct: number
  readonly total: number
}

// ─── Booking ───────────────────────────────────────────────────────────────

export type TimeSlotStatus = 'available' | 'taken' | 'selected'

export interface TimeSlot {
  readonly label: string
  readonly status: TimeSlotStatus
}

export interface TimePeriod {
  readonly label: string
  readonly slots: TimeSlot[]
}

export interface BookingSelection {
  serviceId: ServiceId
  year: number
  month: number /** 0-indexed */
  day: number | null
  timeSlot: string | null
}

// ─── Gallery ───────────────────────────────────────────────────────────────

export interface GalleryDog {
  readonly id: string
  readonly name: string
  readonly breed: string
  readonly service: string
  readonly beforeGradient: string
  readonly afterGradient: string
}

// ─── Team ──────────────────────────────────────────────────────────────────

export interface TeamMember {
  readonly id: string
  readonly name: string
  readonly role: string
  readonly colorClass: string
}

export interface Certification {
  readonly label: string
  readonly detail: string
}

// ─── Timeline ──────────────────────────────────────────────────────────────

export type TimelineVariant = 'default' | 'highlight'

export interface TimelineEntry {
  readonly year: string
  readonly title: string
  readonly body: string
  readonly variant: TimelineVariant
  readonly hasImage?: boolean
  readonly cta?: string
}

// ─── Reviews ───────────────────────────────────────────────────────────────

export interface Review {
  readonly id: string
  readonly quote: string
  readonly reviewerName: string
  readonly petDescription: string
  readonly rating: number
}

// ─── Contact ───────────────────────────────────────────────────────────────

export interface ContactCard {
  readonly icon: string
  readonly title: string
  readonly lines: string[]
}

export interface BusinessInfo {
  readonly phone: string
  readonly address: string[]
  readonly hours: string[]
  readonly parkingInfo: string[]
}
