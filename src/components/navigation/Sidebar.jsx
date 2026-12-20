import { Link, NavLink } from 'react-router-dom'
import Icon from '../Icon'
import { navigation, settingsLink } from './navigation'

function NavigationItem({ item, collapsed, onNavigate }) {
  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      aria-label={collapsed ? item.label : undefined}
      className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
    >
      <Icon name={item.icon} />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

export default function Sidebar({ collapsed = false, onToggle, onNavigate, mobile = false, onClose }) {
  return (
    <aside className={`sidebar${collapsed ? ' sidebar-collapsed' : ''}${mobile ? ' sidebar-mobile' : ''}`} aria-label="Workspace sidebar">
      <div className="sidebar-heading">
        <Link className="brand" to="/dashboard" onClick={onNavigate} aria-label="Streaker home">
          <span className="brand-mark"><Icon name="flame" size={20}/></span>
          {!collapsed && <span>streaker<span className="brand-dot">.</span></span>}
        </Link>
        {mobile && <button className="sidebar-control" onClick={onClose} aria-label="Close navigation" data-initial-focus><Icon name="close"/></button>}
      </div>
      {!collapsed && <div className="workspace-label">YOUR WORKSPACE</div>}
      <nav className="nav-list" aria-label="Main navigation">
        {navigation.map(item => <NavigationItem key={item.to} item={item} collapsed={collapsed} onNavigate={onNavigate}/>)}
      </nav>
      {!collapsed && <div className="workspace-label tools-label">WORKSPACE</div>}
      <nav className="nav-list" aria-label="Workspace settings">
        <NavigationItem item={settingsLink} collapsed={collapsed} onNavigate={onNavigate}/>
      </nav>
      <div className="sidebar-bottom">
        {!collapsed && <div className="sidebar-note"><div className="note-icon"><Icon name="flame" size={17}/></div><strong>Small steps, big change.</strong><p>Keep showing up for yourself, one day at a time.</p></div>}
        {!mobile && <button className="collapse-button" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}><Icon name="panel"/>{!collapsed && <span>Collapse sidebar</span>}</button>}
      </div>
    </aside>
  )
}
