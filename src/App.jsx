import React, { useState, useEffect } from 'react'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Membership from './pages/Membership'
import Trainers from './pages/Trainers'
import Contact from './pages/Contact'
// custom cursor removed per user request
import BackToTop from './components/BackToTop'
import useGlobalEffects from './hooks/useGlobalEffects'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home'
      setCurrentPage(hash)
    }

    // Check initial hash
    handleHashChange()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'about':
        return <About />
      case 'membership':
        return <Membership />
      case 'trainers':
        return <Trainers />
      case 'contact':
        return <Contact />
      default:
        return <Home />
    }
  }

  // run shared effects
  useGlobalEffects()

  return (
    <div className="app">
      <Navbar currentPage={currentPage} />
      {renderPage()}
      <Footer />
      {/* custom cursor disabled */}
      <BackToTop />
    </div>
  )
}

export default App

