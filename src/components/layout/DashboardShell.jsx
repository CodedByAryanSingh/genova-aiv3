import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, ChevronLeft, LogOut, Menu, Search, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import PageBreadcrumb from './PageBreadcrumb'
import NotificationDropdown from './NotificationDropdown'

export default function DashboardShell({ title, nav, children }) {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const profileRef = useRef(null)
  const notificationRef = useRef(null)
  const { role, setRole, unreadCount } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const routeRole = location.pathname.split('/')[1]
  const effectiveRole = ['student','staff','admin'].includes(routeRole) ? routeRole : role

  useEffect(() => {
    const closeProfile = event => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', closeProfile)
    return () => document.removeEventListener('mousedown', closeProfile)
  }, [])

  useEffect(() => {
    const closeNotifications = event => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) setNotificationOpen(false)
    }
    document.addEventListener('mousedown', closeNotifications)
    return () => document.removeEventListener('mousedown', closeNotifications)
  }, [])

  const logout = () => {
    setRole('')
    navigate('/')
  }

  const profileRoute = effectiveRole ? `/${effectiveRole}/profile` : '/'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <img className="brand-logo" src="/images/genova-ai-logo.png" alt="GENOVA AI" />
        </div>
        <button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close navigation"><ChevronLeft size={18} /></button>
        <nav className="side-nav" aria-label="Portal navigation">
          {nav.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === `/${effectiveRole}`} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.badge && <b>{item.badge}</b>}
            </NavLink>
          ))}
        </nav>
        <button className="logout" onClick={logout}><LogOut size={18} /> Sign out</button>
      </aside>

      {open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="page-title">
            <span>{effectiveRole ? `${effectiveRole.charAt(0).toUpperCase()}${effectiveRole.slice(1)} portal` : 'Campus portal'}</span>
            <strong>{title}</strong>
          </div>
          <div className="top-actions">
            <label className="search-box"><Search size={16} /><input placeholder="Search workspace" aria-label="Search workspace" /></label>
            <div className="notification-menu" ref={notificationRef}>
              <button className="icon-btn notification-button" onClick={() => setNotificationOpen(value => !value)} aria-expanded={notificationOpen} aria-label="Notifications">
                <Bell size={19} />{unreadCount > 0 && <i>{unreadCount}</i>}
              </button>
              <NotificationDropdown open={notificationOpen} onClose={() => setNotificationOpen(false)} />
            </div>
            <div className="profile-menu" ref={profileRef}>
              <button className="avatar profile-avatar" type="button" aria-expanded={profileOpen} onClick={() => setProfileOpen(value => !value)}>AS <ChevronDown size={12} /></button>
              {profileOpen && (
                <div className="profile-menu-content">
                  <NavLink to={profileRoute} className="menu-item" onClick={() => setProfileOpen(false)}><User size={16} /><span>Profile</span></NavLink>
                  <button className="menu-item" onClick={logout}><LogOut size={16} /><span>Sign out</span></button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="content">
          <PageBreadcrumb role={effectiveRole || 'student'} current={title} />
          {children}
        </div>
      </main>
    </div>
  )
}
