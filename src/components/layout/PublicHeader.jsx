import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function PublicHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="public-brand" aria-label="GENOVA AI home">
          <img className="brand-logo" src="/images/genova-ai-logo.png" alt="GENOVA AI" />
        </Link>

        <nav id="primary-navigation" className={`public-navigation ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          <a href="#campus" onClick={() => setOpen(false)}>Campus</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setOpen(false)}>Gallery</a>
        </nav>
        <div className="public-portal-links">
          <Link to="/login/student">Student</Link>
          <Link to="/login/staff">Staff</Link>
          <Link className="admin-portal-link" to="/login/admin">Admin</Link>
        </div>
        <button className="public-menu-button" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
