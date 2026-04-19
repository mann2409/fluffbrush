import { useState, useCallback } from 'react'
import type { BookingSelection } from '@/types'
import type { ServiceId } from '@/types'
import { defaultBookingSelection, advanceMonth } from '@/data/booking'

export interface UseBookingReturn {
  selection: BookingSelection
  setService: (id: ServiceId) => void
  setDay: (day: number) => void
  setTimeSlot: (label: string) => void
  prevMonth: () => void
  nextMonth: () => void
}

export function useBooking(): UseBookingReturn {
  const [selection, setSelection] = useState<BookingSelection>(
    defaultBookingSelection
  )

  const setService = useCallback((id: ServiceId) => {
    setSelection((prev) => ({ ...prev, serviceId: id }))
  }, [])

  const setDay = useCallback((day: number) => {
    setSelection((prev) => ({ ...prev, day, timeSlot: null }))
  }, [])

  const setTimeSlot = useCallback((label: string) => {
    setSelection((prev) => ({ ...prev, timeSlot: label }))
  }, [])

  const prevMonth = useCallback(() => {
    setSelection((prev) => {
      const { year, month } = advanceMonth(prev.year, prev.month, -1)
      return { ...prev, year, month, day: null, timeSlot: null }
    })
  }, [])

  const nextMonth = useCallback(() => {
    setSelection((prev) => {
      const { year, month } = advanceMonth(prev.year, prev.month, 1)
      return { ...prev, year, month, day: null, timeSlot: null }
    })
  }, [])

  return { selection, setService, setDay, setTimeSlot, prevMonth, nextMonth }
}
