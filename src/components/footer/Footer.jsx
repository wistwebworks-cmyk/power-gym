import React from 'react'
import logo from '../../assets/favicon.png'

const Footer = () => {
  const handleClick = (e, page) => {
    e.preventDefault()
    window.location.hash = page
  }
  const year = new Date().getFullYear()

  return (
    <footer className="rv">
      <div className="ft-grid">
        <a href="#home" className="ft-logo-link" onClick={(e) => handleClick(e, 'home')} aria-label="Back to top">
          {/* invisible, placed absolutely via CSS */}
        </a>
        <div className="ft-brand">
          <div className="f-logo-en">POWER<span>SURGE</span></div>
          <p className="f-desc">The city's premier training destination. Forging strength, building champions since 2014.</p>
          <div className="ft-socs">
            <a href="https://twitter.com/" target="_blank" rel="noopener" className="ft-soc">𝕏</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener" className="ft-soc">in</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener" className="ft-soc">ig</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" className="ft-soc">fb</a>
          </div>
        </div>
        <div>
          <div className="ft-col-title">Navigate</div>
          <ul className="ft-links">
            <li><a href="#home" onClick={(e) => handleClick(e, 'home')}>Home</a></li>
            <li><a href="#about" onClick={(e) => handleClick(e, 'about')}>About</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Membership</a></li>
            <li><a href="#trainers" onClick={(e) => handleClick(e, 'trainers')}>Trainers</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-col-title">Programs</div>
          <ul className="ft-links">
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Powerlifting</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>HIIT Surge</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Combat Boxing</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>CrossFit WOD</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-col-title">Membership</div>
          <ul className="ft-links">
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Starter Plan</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Pro Athlete</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Elite Beast</a></li>
            <li><a href="#membership" onClick={(e) => handleClick(e, 'membership')}>Free Trial</a></li>
          </ul>
        </div>
        <div>
          <div className="ft-col-title">Contact</div>
          <ul className="ft-links">
            <li><a href="tel:01904485009">01904 485 009</a></li>
            <li><a href="mailto:hello@powersurgegym.com">hello@powersurgegym.com</a></li>
            <li><a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Get Directions</a></li>
            <li><a href="#">Open 24/7</a></li>
          </ul>
        </div>
      </div>
      <div className="ft-bot">
        <div>
          <div className="ft-copy">© {year} Powersurge Gym. All rights reserved. | Built & Designed By <span className='wist'>Wist Webworks</span></div>
        </div>
        <div className="ft-sig"><img src={logo} alt="Powersurge Logo" className="ft-logo-icon" /> POWERSURGE</div>
      </div>
    </footer>
  )
}

export default Footer

