import { useState, useCallback, useMemo } from 'react'
import type { PricingSelection, PriceEstimate } from '@/types'
import type { DogSize, ServiceId, CoatConditionId } from '@/types'
import { calculateEstimate } from '@/data/pricing'

export interface UsePricingReturn {
  selection: PricingSelection
  estimate: PriceEstimate
  setDogSize: (size: DogSize) => void
  toggleService: (id: ServiceId) => void
  setCoatCondition: (id: CoatConditionId) => void
}

const DEFAULT_SELECTION: PricingSelection = {
  dogSize: 'medium',
  selectedServiceIds: new Set<ServiceId>(['full-grooming', 'ear-cleaning']),
  coatCondition: 'good',
}

export function usePricing(): UsePricingReturn {
  const [selection, setSelection] =
    useState<PricingSelection>(DEFAULT_SELECTION)

  const setDogSize = useCallback((dogSize: DogSize) => {
    setSelection((prev) => ({ ...prev, dogSize }))
  }, [])

  const toggleService = useCallback((id: ServiceId) => {
    setSelection((prev) => {
      const next = new Set(prev.selectedServiceIds)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return { ...prev, selectedServiceIds: next }
    })
  }, [])

  const setCoatCondition = useCallback((coatCondition: CoatConditionId) => {
    setSelection((prev) => ({ ...prev, coatCondition }))
  }, [])

  const estimate = useMemo(() => calculateEstimate(selection), [selection])

  return { selection, estimate, setDogSize, toggleService, setCoatCondition }
}
