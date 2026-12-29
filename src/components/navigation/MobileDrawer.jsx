import { useEffect } from 'react'
import Modal from '../Modal'
import Sidebar from './Sidebar'

export default function MobileDrawer({ onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(width > 1100px)')
    function handleResize(event) {
      if (event.matches) onClose()
    }
    desktop.addEventListener('change', handleResize)
    if (desktop.matches) onClose()
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', handleResize)
    }
  }, [onClose])

  return (
    <Modal onClose={onClose} labelledBy="mobile-navigation-title" className="drawer-dialog" backdropClassName="drawer-backdrop">
      <span className="sr-only" id="mobile-navigation-title">Navigation</span>
      <Sidebar mobile onClose={onClose} onNavigate={onClose}/>
    </Modal>
  )
}
