import type { PageId } from '@/types'
import { SERVICES } from '@/data/services'
import { TIME_PERIODS, MONTH_NAMES, WEEKDAY_LABELS, buildCalendarGrid, formatBookingDate, getServicePrice, getServiceDuration } from '@/data/booking'
import { useBooking } from '@/hooks/useBooking'
import { Footer } from '@/components/layout/Footer'
import styles from './BookingPage.module.css'

interface BookingPageProps {
  onNavigate: (page: PageId) => void
}

export function BookingPage({ onNavigate }: BookingPageProps) {
  const { selection, setService, setDay, setTimeSlot, prevMonth, nextMonth } = useBooking()

  const calDays = buildCalendarGrid(selection.year, selection.month)
  const monthLabel = `${MONTH_NAMES[selection.month]} ${selection.year}`

  const dateLabel = selection.day
    ? formatBookingDate(selection.month, selection.day, selection.year)
    : 'Pick a day above'

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.eyebrow}>BOOKING</div>
        <h1 className={styles.title}>
          Find a time that <em>works.</em>
        </h1>
        <p className={styles.sub}>Pick a slot — details in 2 quick steps.</p>

        <div className={styles.steps}>
          {['Pick a time', 'Your dog', 'Contact'].map((label, i) => (
            <div key={label} className={styles.stepGroup}>
              <div className={`${styles.stepItem} ${i === 0 ? styles.stepActive : ''}`}>
                <div className={styles.stepNum}>{i + 1}</div>
                <div className={styles.stepLabel}>{label}</div>
              </div>
              {i < 2 && <div className={styles.stepLine} />}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.layout}>
        {/* ── Left: picker ── */}
        <div className={styles.card}>
          {/* Service tabs */}
          <div className={styles.tabLabel}>SERVICE</div>
          <div className={styles.tabs}>
            {SERVICES.slice(0, 4).map((s) => (
              <button
                key={s.id}
                className={`${styles.tab} ${selection.serviceId === s.id ? styles.tabActive : ''}`}
                onClick={() => setService(s.id)}
              >
                {s.name}
              </button>
            ))}
          </div>

          {/* Calendar */}
          <div className={styles.calHeader}>
            <div className={styles.calMonth}>{monthLabel}</div>
            <div className={styles.calNavGroup}>
              <button className={styles.calNav} onClick={prevMonth}>‹</button>
              <button className={styles.calNav} onClick={nextMonth}>›</button>
            </div>
          </div>

          <div className={styles.calGrid}>
            {WEEKDAY_LABELS.map((d, i) => (
              <div key={`wd-${i}`} className={styles.calDayName}>{d}</div>
            ))}
            {calDays.map((cell, i) => (
              <button
                key={i}
                className={`${styles.calDay} ${!cell.isCurrentMonth ? styles.calInactive : ''} ${cell.isCurrentMonth && cell.day === selection.day ? styles.calSelected : ''}`}
                onClick={() => cell.isCurrentMonth && setDay(cell.day)}
                disabled={!cell.isCurrentMonth}
              >
                {cell.day}
              </button>
            ))}
          </div>

          {/* Time slots */}
          {TIME_PERIODS.map((period) => (
            <div key={period.label}>
              <div className={styles.timeLabel}>{period.label}</div>
              <div className={styles.timeSlots}>
                {period.slots.map((slot) => (
                  <button
                    key={slot.label}
                    className={`${styles.timeSlot} ${slot.status === 'taken' ? styles.slotTaken : ''} ${selection.timeSlot === slot.label ? styles.slotSelected : ''}`}
                    onClick={() => slot.status !== 'taken' && setTimeSlot(slot.label)}
                    disabled={slot.status === 'taken'}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Right: summary ── */}
        <div className={styles.card}>
          <div className={styles.summaryTitle}>YOUR BOOKING</div>

          <div className={styles.summaryRow}>
            <div className={`${styles.summaryIcon} ${styles.iconRed}`}>✂️</div>
            <div>
              <div className={styles.summaryInfoLabel}>Service</div>
              <div className={styles.summaryInfoVal}>
                {SERVICES.find((s) => s.id === selection.serviceId)?.name ?? '—'}
              </div>
              <div className={styles.summaryInfoSub}>{getServiceDuration(selection)}</div>
            </div>
          </div>

          <div className={styles.summaryRow}>
            <div className={`${styles.summaryIcon} ${styles.iconBlue}`}>📅</div>
            <div>
              <div className={styles.summaryInfoLabel}>Date &amp; time</div>
              <div className={styles.summaryInfoVal}>{dateLabel}</div>
              <div className={styles.summaryInfoSub}>{selection.timeSlot ?? 'No time selected'}</div>
            </div>
          </div>

          <hr className={styles.divider} />

          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Estimated total</span>
            <span className={styles.totalPrice}>{getServicePrice(selection)}</span>
          </div>

          <button className={styles.continueBtn}>Continue →</button>
          <div className={styles.summaryNote}>Final price confirmed at pickup.</div>
          <div className={styles.firstTime}>
            ❤️{' '}
            <div>
              <strong>First-time with us?</strong> We'll meet you &amp; your
              dog for 5 min before we start.
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
