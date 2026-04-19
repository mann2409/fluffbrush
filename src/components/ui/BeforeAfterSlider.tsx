import { useState, useRef, useCallback, useEffect } from 'react'
import styles from './BeforeAfterSlider.module.css'

interface BeforeAfterSliderProps {
  beforeGradient?: string
  afterGradient?: string
  dogName?: string
  compact?: boolean
}

export function BeforeAfterSlider({
  beforeGradient = 'linear-gradient(135deg,#b0b0b0,#c8c8c8)',
  afterGradient = 'linear-gradient(135deg,#e8c4b0,#d4a898)',
  dogName = 'LUNA',
  compact = false,
}: BeforeAfterSliderProps) {
  const [pct, setPct] = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const updateFromX = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const next = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
    setPct(next)
  }, [])

  useEffect(() => {
    if (!dragging) return
    const onMove = (e: MouseEvent) => updateFromX(e.clientX)
    const onTouch = (e: TouchEvent) => { if (e.touches[0]) updateFromX(e.touches[0].clientX) }
    const onUp = () => setDragging(false)
    document.addEventListener('mousemove', onMove)
    document.addEventListener('touchmove', onTouch, { passive: true })
    document.addEventListener('mouseup', onUp)
    document.addEventListener('touchend', onUp)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('touchmove', onTouch)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('touchend', onUp)
    }
  }, [dragging, updateFromX])

  return (
    <div className={compact ? styles.wrapCompact : styles.wrap}>
      <div
        ref={containerRef}
        className={styles.slider}
        onClick={(e) => updateFromX(e.clientX)}
      >
        {/* After layer (full width, underneath) */}
        <div className={styles.after} style={{ background: afterGradient }} />

        {/* Before layer (clipped) */}
        <div
          className={styles.before}
          style={{
            background: beforeGradient,
            clipPath: `inset(0 ${100 - pct}% 0 0)`,
          }}
        />

        {/* Divider line */}
        <div className={styles.divider} style={{ left: `${pct}%` }} />

        {/* Labels */}
        <span className={`${styles.label} ${styles.labelBefore}`}>BEFORE</span>
        <span className={`${styles.label} ${styles.labelAfter}`}>AFTER</span>

        {/* Dog name tag */}
        {!compact && (
          <div className={styles.name}>BEFORE · {dogName}</div>
        )}

        {/* Drag handle */}
        <div
          className={styles.handle}
          style={{ left: `${pct}%` }}
          onMouseDown={(e) => { e.preventDefault(); setDragging(true) }}
          onTouchStart={() => setDragging(true)}
        >
          ⇄
        </div>
      </div>

      {!compact && (
        <div className={styles.hint}>← drag to reveal the magic →</div>
      )}
    </div>
  )
}
