import React, { useState, useEffect } from 'react'

const Navbar = ({ currentPage = 'home' }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleClick = (e, page) => {
    e.preventDefault()
    window.location.hash = page
    setMenuOpen(false)
  }

  // close mobile menu when escape pressed
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <nav id="navbar" className={menuOpen ? 'open' : ''}>
      <a href="#home" className="logo-wrap" onClick={(e) => handleClick(e, 'home')} style={{gap: '2px'}}>
        <img src="/src/assets/favicon.png" alt="Powersurge Logo" className="logo-icon" style={{width:'75px', height:'75px'}} />
        <div className="logo-text">
          <div className="logo-en">POWER<span>SURGE</span></div>
        </div>
      </a>

      <button
        className={"hamburger" + (menuOpen ? ' open' : '')}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(o => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className="nav-links" id="navLinks">
        <li><a href="#home" onClick={(e) => handleClick(e, 'home')} data-page="home" className={currentPage === 'home' ? 'active' : ''}>Home</a></li>
        <li><a href="#about" onClick={(e) => handleClick(e, 'about')} data-page="about" className={currentPage === 'about' ? 'active' : ''}>About</a></li>
        <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')} data-page="membership" className={currentPage === 'membership' ? 'active' : ''}>Pricing</a></li>
        <li><a href="#trainers" onClick={(e) => handleClick(e, 'trainers')} data-page="trainers" className={currentPage === 'trainers' ? 'active' : ''}>Trainers</a></li>
        <li><a href="#contact" onClick={(e) => handleClick(e, 'contact')} data-page="contact" className={currentPage === 'contact' ? 'active' : ''}>Contact</a></li>
      </ul>

      <div className="nav-right">
        <a href="#membership" onClick={(e) => handleClick(e, 'membership')} className="nav-btn">
          Join Now
        </a>
      </div>

      {/* mobile overlay menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li><a href="#home" onClick={(e) => handleClick(e, 'home')} className={currentPage === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#about" onClick={(e) => handleClick(e, 'about')} className={currentPage === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')} className={currentPage === 'membership' ? 'active' : ''}>Pricing</a></li>
            <li><a href="#trainers" onClick={(e) => handleClick(e, 'trainers')} className={currentPage === 'trainers' ? 'active' : ''}>Trainers</a></li>
            <li><a href="#contact" onClick={(e) => handleClick(e, 'contact')} className={currentPage === 'contact' ? 'active' : ''}>Contact</a></li>
          </ul>
          <a href="#membership" onClick={(e) => handleClick(e, 'membership')} className="nav-btn">
            Join Now
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar

