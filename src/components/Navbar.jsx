'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShieldCheck, ArrowRight, Smartphone } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Clinical Ecosystem', href: '#ecosystem' },
  { label: 'Verified Specialists', href: '#doctors' },
  { label: 'Live Dashboards', href: '#dashboards' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`site-header ${scrolled ? 'header-scrolled' : ''}`}
    >
      <div className="container header-container">
        {/* Logo with clean authentic reveal */}
        <a href="#home" className="header-logo-link">
          <img
            src="/logo.png"
            alt="DocMotez - Your Trusted Clinical Partner"
            className="brand-logo-img"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navLinks.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="nav-item-link"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <div className="badge-clinical-status">
            <span className="pulse-gold-dot"></span>
            <span className="badge-text">Clinical Active</span>
          </div>

          <a
            href="#download"
            className="btn-gold-shine btn-primary-blue header-cta"
          >
            <span>Get Application</span>
            <Smartphone size={16} />
          </a>

          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-dropdown"
          >
            <div className="container mobile-dropdown-content">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="mobile-cta-wrapper">
                <a
                  href="#download"
                  className="btn-gold-shine btn-primary-blue"
                  style={{ width: '100%' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Download DocMotez App</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
