import type {
  DogSizeOption,
  CoatCondition,
  PricingSelection,
  PriceEstimate,
} from '@/types'
import { SERVICE_MAP } from '@/data/services'

export const DOG_SIZES: readonly DogSizeOption[] = [
  {
    id: 'small',
    label: 'Small',
    weightRange: 'under 20 lb',
    emoji: '🐕',
    priceMultiplier: 0.85,
  },
  {
    id: 'medium',
    label: 'Medium',
    weightRange: '20–50 lb',
    emoji: '🐕',
    priceMultiplier: 1.0,
  },
  {
    id: 'large',
    label: 'Large',
    weightRange: '50+ lb',
    emoji: '🦮',
    priceMultiplier: 1.25,
  },
] as const

export const COAT_CONDITIONS: readonly CoatCondition[] = [
  {
    id: 'good',
    label: 'Good',
    note: 'no mats',
    surchargePct: 0,
  },
  {
    id: 'matted',
    label: 'Matted',
    note: '+25%',
    surchargePct: 25,
  },
  {
    id: 'heavy-shed',
    label: 'Heavy shed',
    note: '+15%',
    surchargePct: 15,
  },
] as const

export const DOG_SIZE_MAP: ReadonlyMap<string, DogSizeOption> = new Map(
  DOG_SIZES.map((s) => [s.id, s])
)

export const COAT_CONDITION_MAP: ReadonlyMap<string, CoatCondition> = new Map(
  COAT_CONDITIONS.map((c) => [c.id, c])
)

export function calculateEstimate(selection: PricingSelection): PriceEstimate {
  const sizeOption = DOG_SIZE_MAP.get(selection.dogSize)
  const coatOption = COAT_CONDITION_MAP.get(selection.coatCondition)

  if (!sizeOption || !coatOption) {
    return { lines: [], surchargeLabel: null, surchargePct: 0, total: 0 }
  }

  const lines = Array.from(selection.selectedServiceIds)
    .map((id) => SERVICE_MAP.get(id))
    .filter((s): s is NonNullable<typeof s> => s != null)
    .map((service) => ({
      label: service.name,
      amount: Math.round(service.basePrice * sizeOption.priceMultiplier),
    }))

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0)
  const total =
    coatOption.surchargePct > 0
      ? Math.round(subtotal * (1 + coatOption.surchargePct / 100))
      : subtotal

  return {
    lines,
    surchargeLabel:
      coatOption.surchargePct > 0 ? coatOption.label : null,
    surchargePct: coatOption.surchargePct,
    total,
  }
}
