import { useCallback, useState } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import Icon from '../components/Icon'
import MobileDrawer from '../components/navigation/MobileDrawer'
import Sidebar from '../components/navigation/Sidebar'
import { navigation, settingsLink } from '../components/navigation/navigation'
import useSidebarPreference from '../hooks/useSidebarPreference'

export default function AppLayout() {
  const [collapsed, toggleCollapsed] = useSidebarPreference()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])
  const { pathname } = useLocation()
  const currentPage = [...navigation, settingsLink].find(item => matchPath(item.to, pathname))?.label || 'Page not found'

  return (
    <div className="app-shell">
      <div className={`desktop-sidebar${collapsed ? ' is-collapsed' : ''}`}>
        <Sidebar collapsed={collapsed} onToggle={toggleCollapsed}/>
      </div>
      {drawerOpen && <MobileDrawer onClose={closeDrawer}/>}
      <div className="main">
        <header className="topbar">
          <button className="menu-button" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}><Icon name="menu" size={22}/></button>
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14}/><strong>{currentPage}</strong></div>
        </header>
        <main className="content" id="main-content"><Outlet/></main>
      </div>
    </div>
  )
}
