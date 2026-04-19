import type { Service } from '@/types'

export const SERVICES: readonly Service[] = [
  {
    id: 'full-grooming',
    name: 'Full grooming',
    tagline: 'FULL GROOMING',
    description: 'bath + cut + nails + ears',
    durationMinutes: 120,
    basePrice: 65,
    icon: '✂️',
    colorClass: 'service-color-1',
  },
  {
    id: 'bath-blow-dry',
    name: 'Bath & blow dry',
    tagline: 'BATH & BLOW DRY',
    description: 'shampoo, condition, fluff',
    durationMinutes: 45,
    basePrice: 35,
    icon: '🛁',
    colorClass: 'service-color-2',
  },
  {
    id: 'nail-trim',
    name: 'Nail trim',
    tagline: 'NAIL TRIM',
    description: 'clip, file, pamper',
    durationMinutes: 15,
    basePrice: 15,
    icon: '🐾',
    colorClass: 'service-color-3',
  },
  {
    id: 'de-shedding',
    name: 'De-shedding',
    tagline: 'DE-SHEDDING',
    description: 'undercoat release treatment',
    durationMinutes: 60,
    basePrice: 45,
    icon: '🌀',
    colorClass: 'service-color-4',
  },
  {
    id: 'ear-cleaning',
    name: 'Ear cleaning',
    tagline: 'EAR CLEANING',
    description: 'gentle flush + inspection',
    durationMinutes: 15,
    basePrice: 12,
    icon: '👂',
    colorClass: 'service-color-5',
  },
  {
    id: 'puppy-grooming',
    name: 'Puppy grooming',
    tagline: 'PUPPY GROOMING',
    description: 'first-timer intro package',
    durationMinutes: 60,
    basePrice: 40,
    icon: '🐶',
    colorClass: 'service-color-6',
  },
] as const

export const SERVICE_MAP: ReadonlyMap<string, Service> = new Map(
  SERVICES.map((s) => [s.id, s])
)

/** Formatted duration string, e.g. "~2h" or "~45m" */
export function formatDuration(minutes: number): string {
  if (minutes >= 60) {
    const h = minutes / 60
    return `~${Number.isInteger(h) ? h : h.toFixed(1)}h`
  }
  return `~${minutes}m`
}

/** Formatted price, e.g. "from $65" or "$15" for fixed-price services */
export function formatPrice(service: Service): string {
  // Nail trim and ear cleaning are fixed; others scale with size
  const fixedPriceIds = new Set(['nail-trim', 'ear-cleaning'])
  return fixedPriceIds.has(service.id)
    ? `$${service.basePrice}`
    : `from $${service.basePrice}`
}
