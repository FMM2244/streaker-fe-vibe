import { useEffect, useState } from 'react'

const storageKey = 'streaker-sidebar-collapsed'

export default function useSidebarPreference() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'true'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, String(collapsed))
    } catch {
      // The sidebar remains usable when storage is unavailable.
    }
  }, [collapsed])

  function toggleCollapsed() {
    setCollapsed(previous => !previous)
  }

  return [collapsed, toggleCollapsed]
}
