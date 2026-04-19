import type { TimePeriod, BookingSelection } from '@/types'
import { SERVICE_MAP } from '@/data/services'

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const

export const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const

/** Static time-slot template for a typical day */
export const TIME_PERIODS: readonly TimePeriod[] = [
  {
    label: 'MORNING',
    slots: [
      { label: '9:00a',  status: 'taken' },
      { label: '9:30a',  status: 'available' },
      { label: '10:00a', status: 'taken' },
      { label: '10:30a', status: 'available' },
      { label: '11:00a', status: 'available' },
      { label: '11:30a', status: 'available' },
    ],
  },
  {
    label: 'AFTERNOON',
    slots: [
      { label: '1:00p', status: 'taken' },
      { label: '1:30p', status: 'available' },
      { label: '2:00p', status: 'available' },
      { label: '2:30p', status: 'available' },
      { label: '3:00p', status: 'available' },
      { label: '3:30p', status: 'available' },
    ],
  },
] as const

// ─── Calendar helpers ──────────────────────────────────────────────────────

export interface CalendarDay {
  day: number
  isCurrentMonth: boolean
}

/** Returns the days to render in a month calendar grid (Mon-first) */
export function buildCalendarGrid(year: number, month: number): CalendarDay[] {
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  // Convert Sunday=0 to Monday-first offset
  const offset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()

  const cells: CalendarDay[] = []

  for (let i = 0; i < offset; i++) {
    cells.push({ day: prevMonthDays - offset + i + 1, isCurrentMonth: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, isCurrentMonth: true })
  }

  return cells
}

export function advanceMonth(
  year: number,
  month: number,
  direction: 1 | -1
): { year: number; month: number } {
  let m = month + direction
  let y = year
  if (m > 11) { m = 0; y++ }
  if (m < 0)  { m = 11; y-- }
  return { year: y, month: m }
}

export function formatBookingDate(
  month: number,
  day: number,
  year: number
): string {
  const date = new Date(year, month, day)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })
}

/** Default booking selection — first available service, current month */
export function defaultBookingSelection(): BookingSelection {
  const now = new Date()
  return {
    serviceId: 'full-grooming',
    year: now.getFullYear(),
    month: now.getMonth(),
    day: null,
    timeSlot: null,
  }
}

export function getServicePrice(selection: BookingSelection): string {
  const service = SERVICE_MAP.get(selection.serviceId)
  return service ? `$${service.basePrice}` : '—'
}

export function getServiceDuration(selection: BookingSelection): string {
  const service = SERVICE_MAP.get(selection.serviceId)
  if (!service) return '—'
  const m = service.durationMinutes
  if (m >= 60) return `~${m / 60}h`
  return `~${m} min`
}
