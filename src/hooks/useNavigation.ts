import { useState, useCallback } from 'react'
import type { PageId } from '@/types'

export interface UseNavigationReturn {
  currentPage: PageId
  navigate: (page: PageId) => void
}

export function useNavigation(initial: PageId = 'home'): UseNavigationReturn {
  const [currentPage, setCurrentPage] = useState<PageId>(initial)

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return { currentPage, navigate }
}
