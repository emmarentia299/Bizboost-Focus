import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const links = [
    { to: '/', label: 'Communities' },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/growth-partner', label: 'Growth Partners' },
    { to: '/calculator', label: 'Earnings Calculator' },
    { to: '/register', label: 'Register Business' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>🇿🇦 South Africa's local business network</span>
          <div className="topbar-contact">
            <a href="tel:0624634108"><Phone size={13} /> 062 463 4108</a>
            <span className="dot">•</span>
            <a href="mailto:emmarentia299@gmail.com"><Mail size={13} /> emmarentia299@gmail.com</a>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="wrap navbar-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <div className="brand-logo">
              <img src="/bizboost-logo.jpeg" alt="BizBoost SA logo" />
            </div>
            <div className="brand-text">
              <span className="brand-name">BizBoost <strong>SA™</strong></span>
              <span className="brand-tagline">CONNECT • GROW • THRIVE</span>
            </div>
          </Link>

          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`nav-links${open ? ' open' : ''}`}>
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`nav-link${pathname === l.to ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/growth-partner#apply"
              className="btn btn-primary btn-sm"
              onClick={() => setOpen(false)}
            >
              Become a Partner →
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
