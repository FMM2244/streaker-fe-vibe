import { useState } from 'react'

const storageKey = 'streaker-sidebar-collapsed'

export default function useSidebarPreference() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'true'
    } catch {
      return false
    }
  })

  function toggleCollapsed() {
    setCollapsed(previous => {
      const next = !previous
      try {
        localStorage.setItem(storageKey, String(next))
      } catch {
        // The sidebar remains usable when storage is unavailable.
      }
      return next
    })
  }

  return [collapsed, toggleCollapsed]
}
