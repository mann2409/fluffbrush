import { useState, useRef, useCallback, useEffect } from 'react'

export interface UseBeforeAfterSliderReturn {
  sliderPct: number
  containerRef: React.RefObject<HTMLDivElement | null>
  handleMouseDown: () => void
  handleTouchStart: () => void
}

export function useBeforeAfterSlider(
  initial = 50
): UseBeforeAfterSliderReturn {
  const [sliderPct, setSliderPct] = useState(initial)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const clamp = (v: number, min: number, max: number) =>
    Math.max(min, Math.min(max, v))

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 5, 95)
    setSliderPct(pct)
  }, [])

  const handleMouseDown = useCallback(() => setIsDragging(true), [])
  const handleTouchStart = useCallback(() => setIsDragging(true), [])

  useEffect(() => {
    if (!isDragging) return

    const onMove = (e: MouseEvent) => updateFromClientX(e.clientX)
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updateFromClientX(e.touches[0].clientX)
    }
    const onUp = () => setIsDragging(false)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('touchmove', onTouchMove, { passive: true })
    document.addEventListener('mouseup', onUp)
    document.addEventListener('touchend', onUp)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('touchend', onUp)
    }
  }, [isDragging, updateFromClientX])

  const handleContainerClick = useCallback(
    (e: React.MouseEvent) => updateFromClientX(e.clientX),
    [updateFromClientX]
  )

  return {
    sliderPct,
    containerRef,
    handleMouseDown,
    handleTouchStart,
    // expose click handler via a slightly different shape below
    _handleContainerClick: handleContainerClick,
  } as UseBeforeAfterSliderReturn & { _handleContainerClick: (e: React.MouseEvent) => void }
}
