import React, { useState, useEffect } from 'react'
import logo from '../../assets/favicon.png'
import './Navbar.css'

const Navbar = ({ currentPage = 'home' }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleClick = (e, page) => {
    e.preventDefault()
    window.location.hash = page
    setMenuOpen(false)
  }

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'membership', label: 'Pricing' },
    { id: 'trainers', label: 'Trainers' },
    { id: 'contact', label: 'Contact' }
  ]

  // close mobile menu when escape pressed & add body class
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const root = document.documentElement
    if (menuOpen) {
      root.classList.add('nav-open')
      document.body.classList.add('nav-open')
    } else {
      root.classList.remove('nav-open')
      document.body.classList.remove('nav-open')
    }
    return () => {
      root.classList.remove('nav-open')
      document.body.classList.remove('nav-open')
    }
  }, [menuOpen])

  const mobileMenuStyle = menuOpen
    ? { opacity: 1, pointerEvents: 'auto', transform: 'translateY(0)' }
    : undefined

  return (
    <nav id="navbar" className={menuOpen ? 'open' : ''} data-open={menuOpen}>
      <a href="#home" className="logo-wrap" onClick={(e) => handleClick(e, 'home')}>
        <img src={logo} alt="Powersurge Logo" className="logo-bull" />
        <div className="logo-text">
          <div className="logo-en">POWER<span>SURGE</span></div>
        </div>
      </a>

      <button
        className={"hamburger" + (menuOpen ? ' open' : '')}
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setMenuOpen(o => !o)
        }}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className="nav-links" id="navLinks">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              data-page={item.id}
              className={currentPage === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <a href="#membership" onClick={(e) => handleClick(e, 'membership')} className="nav-btn">
          Join Now
        </a>
      </div>

      {/* mobile overlay menu */}
      <div
        className={"mobile-menu" + (menuOpen ? ' open' : '')}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        style={mobileMenuStyle}
        onMouseDown={() => setMenuOpen(false)}
      >
        <div
          className="mobile-menu-inner"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-menu-header">
            <div className="mobile-title">Menu</div>
            <button className="mobile-close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <span />
              <span />
            </button>
          </div>
          <ul className="mobile-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={currentPage === item.id ? 'active' : ''}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#membership" onClick={(e) => handleClick(e, 'membership')} className="nav-btn mobile-cta">
            Join Now
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

