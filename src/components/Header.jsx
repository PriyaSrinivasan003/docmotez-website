import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import docmotezLogo from '../assets/logo.png'
import {
  Menu,
  X,
  PhoneCall,
  Clock,
  ShieldCheck,
  Smartphone,
  ExternalLink,
} from 'lucide-react'
import { FaGooglePlay, FaInstagram, FaYoutube } from 'react-icons/fa'

// Matching exact navigation items from the user's uploaded reference image
const navMenuItems = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about' },
  { label: 'SERVICES', path: '/services' },
  { label: 'WHY CHOOSE US', path: '/why-choose-us' },
  { label: 'BLOG', path: '/blog' },
  { label: 'CONTACT', path: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    // Reset on route change
    setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <header className={`global-header-wrapper${isHome && !scrolled ? ' header-transparent' : ''}`}>
      {/* 1. Official Deep Navy Top Bar (as featured in the user's reference image top edge) */}
      <div className="top-navy-bar">
        <div className="container top-navy-inner">
          <div className="top-bar-left">
            <span className="top-status-indicator">
              <span className="status-dot-gold"></span>
              Clinical Server Status: <strong>Operating Normally (99.98%)</strong>
            </span>
            <span className="top-divider">|</span>
            <span className="top-hotline">
              <PhoneCall size={13} className="text-gold" />
              Direct Clinical Inquiries: <a href="tel:+919962515246" style={{ color: 'inherit', textDecoration: 'none' }}><strong>+91 9962515246</strong></a>, <a href="tel:+919884715245" style={{ color: 'inherit', textDecoration: 'none' }}><strong>9884715245</strong></a>
            </span>
          </div>

          <div className="top-bar-right">
            <div className="top-social-links">
              <a
                href="https://www.instagram.com/docmotez?cnvx=MWV3YTltdXhrazdwYw=="
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="top-social-icon"
              >
                <FaInstagram size={13} />
              </a>
              <a
                href="https://youtube.com/@docmotez-n5b?si=n6K6ykwA6BNQZLVi"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                className="top-social-icon"
              >
                <FaYoutube size={13} />
              </a>
            </div>
            <span className="top-divider">|</span>
            <a
              href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
              target="_blank"
              rel="noopener noreferrer"
              className="top-play-pill"
            >
              <FaGooglePlay size={11} className="text-gold" />
              <span>Patient App</span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
              target="_blank"
              rel="noopener noreferrer"
              className="top-play-pill gold-pill"
            >
              <FaGooglePlay size={11} />
              <span>Doctor App</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar with the exact uppercase labels and active gold highlight */}
      <div className={`main-navbar ${scrolled ? 'main-navbar-scrolled' : ''}`}>
        <div className="container main-navbar-container">
          {/* Authentic DOC MOTEZ Logo */}
          <Link to="/" className="brand-logo-container" aria-label="DOC MOTEZ Home">
            <img
              src={docmotezLogo}
              alt="DOC MÖTEZ - Your Trusted Clinical Partner"
              className="site-logo-image"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/logo.png';
              }}
            />
          </Link>

          {/* Exact Navigation Menu from reference */}
          <nav className="site-navigation-menu" aria-label="Primary Navigation">
            {navMenuItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`nav-link-item ${isActive ? 'nav-link-active' : ''}`}
                >
                  <span className="nav-link-label">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="nav-active-gold-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Action Button: Get App / Consultation */}
          <div className="nav-actions-wrapper">
            <Link
              to="/contact"
              className="btn-gold-shine btn-primary-blue nav-consult-btn"
            >
              <span>Book Appointment</span>
            </Link>

            <button
              className="mobile-hamburger-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation drawer"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-nav-drawer"
          >
            <div className="container mobile-drawer-inner">
              {navMenuItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`mobile-nav-row ${isActive ? 'mobile-nav-row-active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-active-tag">Active</span>}
                  </Link>
                )
              })}

              <div className="mobile-drawer-downloads">
                <a
                  href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine btn-primary-blue mobile-btn-full"
                >
                  <FaGooglePlay size={16} />
                  <span>Download Patient App</span>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine btn-gold-accent mobile-btn-full"
                >
                  <FaGooglePlay size={16} />
                  <span>Doctor Clinical App</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
