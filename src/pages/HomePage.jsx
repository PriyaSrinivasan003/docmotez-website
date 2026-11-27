import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import docmotezLogo from '../assets/logo.png'
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Activity,
  Star,
  Users,
  Lock,
  ArrowRight,
  Search,
  Stethoscope,
  Heart,
  UserCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Shield,
  CalendarDays,
  Zap,
} from 'lucide-react'
import { FaGooglePlay } from 'react-icons/fa'
import ECGLine from '../components/ECGLine'
import DashboardShowcase from '../components/DashboardShowcase'
import TrustMetrics from '../components/TrustMetrics'
import DownloadSection from '../components/DownloadSection'

const heroSlides = [
  { bg: '/hero-slide-1.png', theme: 'light' },
  { bg: '/hero-slide-2.png', theme: 'dark' },
]

export default function HomePage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [isPaused, nextSlide])

  return (
    <div className="page-wrapper home-page-wrapper">
      {/* 1. Full-Width Auto-Swipe Hero Slider */}
      <section
        className="hero-slider-section"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides track — crossfade background images */}
        <div className="hero-slides-track">
          {heroSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`hero-slide hero-slide-${slide.theme}${idx === activeSlide ? ' hero-slide-active' : ''}`}
              style={{ backgroundImage: `url(${slide.bg})` }}
            />
          ))}

          {/* Content overlay — above all slides */}
          <div className="hero-content-overlay">
            <div className="hero-content-inner">

              {/* Headline */}
              <h1 className="hero-overlay-title heading-playfair">
                <span className="hero-overlay-line">
                  Expert Care.
                  <svg width="72" height="24" viewBox="0 0 72 24" fill="none" className="hero-ecg-svg">
                    <path d="M0 12 L16 12 L20 4 L27 20 L34 2 L41 22 L46 10 L52 14 L56 12 L72 12"
                      stroke="#EBA71E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="hero-overlay-line">Personal Connection.</span>
                <span className="hero-overlay-line hero-gold-italic">Better Health.</span>
              </h1>

              {/* Subtitle */}
              <p className="hero-overlay-sub">
                Connect with trusted doctors, book appointments<br />
                and manage your healthcare journey with Doc Motez.
              </p>

              {/* Feature row */}
              <div className="hero-overlay-features">
                <div className="hero-feat-item">
                  <ShieldCheck size={22} className="text-royal" />
                  <span>Trusted<br/>Doctors</span>
                </div>
                <div className="hero-feat-divider" />
                <div className="hero-feat-item">
                  <CalendarDays size={22} className="text-royal" />
                  <span>Easy<br/>Appointments</span>
                </div>
                <div className="hero-feat-divider" />
                <div className="hero-feat-item">
                  <Lock size={22} className="text-royal" />
                  <span>Secure<br/>&amp; Reliable</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="hero-overlay-btns">
                <Link to="/contact" className="hero-btn-book">
                  <CalendarDays size={17} />
                  <span>Book Appointment</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="hero-btn-explore">
                  <Users size={17} />
                  <span>Explore Doctors</span>
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* Dot indicators */}
        <div className="hero-slider-dots">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              className={`hero-dot ${idx === activeSlide ? 'hero-dot-active' : ''}`}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow controls */}
        <button
          className="hero-arrow hero-arrow-prev"
          onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          aria-label="Previous slide"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          className="hero-arrow hero-arrow-next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* ECG divider below */}
        <div className="hero-ecg-divider">
          <div className="ecg-label">
            <span className="gold-dot"></span>
            <span>LIVE CLINICAL TELEMETRY STREAM • SYNCHRONIZED HEALTHCARE ECOSYSTEM</span>
          </div>
          <ECGLine height={45} />
        </div>
      </section>

      {/* 2. Key Pillars of Clinical Excellence */}
      <section className="home-pillars-section">
        <div className="container">
          <div className="section-head-center">
            <div className="subhead-pill">
              <span className="gold-dot"></span>
              <span>STANDARDS OF MEDICAL CARE</span>
            </div>
            <h2 className="section-title-large heading-playfair">
              How DOC MOTEZ Transforms Your Healthcare Journey
            </h2>
            <p className="section-desc-center">
              Designed by medical professionals to eliminate administrative delays, diagnostic errors,
              and fragmented clinical histories.
            </p>
          </div>

          <div className="home-pillars-grid">
            <div className="pillar-item-card">
              <div className="pillar-num-badge">01</div>
              <h3 className="pillar-title">Verified Board Specialists</h3>
              <p className="pillar-desc">
                Every physician passes stringent credential reviews, state licensing validation,
                and clinical peer reviews before consulting on our platform.
              </p>
              <Link to="/about" className="pillar-link">
                <span>View Clinical Governance</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="pillar-item-card highlighted-pillar">
              <div className="pillar-num-badge gold-badge">02</div>
              <h3 className="pillar-title">Interoperable EHR Records</h3>
              <p className="pillar-desc">
                Your medical history, imaging scans, and prescriptions travel securely with you.
                No repeated paperwork or lost diagnostic lab tests.
              </p>
              <Link to="/services" className="pillar-link">
                <span>Explore Health Records</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="pillar-item-card">
              <div className="pillar-num-badge">03</div>
              <h3 className="pillar-title">Smart Triage & Zero Queue</h3>
              <p className="pillar-desc">
                Pre-appointment clinical triage algorithms ensure patients are paired with the exact
                sub-specialist they need, reducing wait times by up to 74%.
              </p>
              <Link to="/why-choose-us" className="pillar-link">
                <span>See Clinical Outcomes</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services Overview */}
      <section className="home-services-preview">
        <div className="container">
          <div className="split-header-row">
            <div>
              <div className="subhead-pill">
                <span className="gold-dot"></span>
                <span>CORE SPECIALTIES & SERVICES</span>
              </div>
              <h2 className="section-title-large heading-playfair">
                End-to-End Clinical Services
              </h2>
            </div>
            <Link to="/services" className="btn-gold-shine btn-outline-navy">
              <span>View All 12 Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="home-services-grid">
            {[
              {
                title: 'PATIENT MANAGEMENT',
                desc: 'Once the patient has been added by the clinics, registration is complete. Sign in with ease, access accurate e-prescriptions, and receive real-time appointment confirmations.',
                tag: 'Patient Portal',
              },
              {
                title: 'DOCTOR MANAGEMENT',
                desc: 'Manage clinical schedules, consultation fees, and patient queues. View all upcoming appointments and modify availability dynamically.',
                tag: 'Physician Console',
              },
              {
                title: 'BOOK APPOINTMENT',
                desc: 'Seamless appointment scheduling through web or mobile. Select in-clinic visits or high-quality HIPAA-compliant video consultations.',
                tag: 'Instant Booking',
              },
              {
                title: 'VIDEO CONSULTATION',
                desc: 'Secure, encrypted high-definition teleconsultations with adaptive streaming and one-click join from any mobile or desktop device.',
                tag: 'Encrypted Telehealth',
              },
            ].map((srv) => (
              <div key={srv.title} className="home-service-card">
                <span className="card-top-tag">{srv.tag}</span>
                <h3 className="srv-title">{srv.title}</h3>
                <p className="srv-desc">{srv.desc}</p>
                <Link to="/services" className="srv-action">
                  <span>Learn more</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Live SaaS Dashboard Showcase */}
      <DashboardShowcase />

      {/* 5. Trust Metrics */}
      <TrustMetrics />

      {/* 6. Why Choose Us Teaser Banner */}
      <section className="home-why-teaser">
        <div className="container">
          <div className="teaser-box-ice">
            <div className="teaser-content">
              <span className="subhead-pill">
                <span className="gold-dot"></span>
                <span>CLINICAL BENCHMARK</span>
              </span>
              <h2 className="heading-playfair teaser-heading">
                Why 50,000+ Patients and 500+ Doctors Rely on DOC MOTEZ
              </h2>
              <p className="teaser-body">
                Unlike generic teleconsultation apps that use anonymous medical assistants,
                DOC MOTEZ provides direct access to fully licensed senior specialists with verified
                clinical credentials and hospital privileges.
              </p>
              <div className="teaser-actions">
                <Link to="/why-choose-us" className="btn-gold-shine btn-primary-blue">
                  <span>Explore Full Comparison</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-gold-shine btn-outline-navy">
                  <span>Speak With Clinical Advisor</span>
                </Link>
              </div>
            </div>
            <div className="teaser-stats-col">
              <div className="t-stat-pill">
                <strong className="text-royal">99.8%</strong>
                <span>Clinical Accuracy Index</span>
              </div>
              <div className="t-stat-pill">
                <strong className="text-gold">14 Min</strong>
                <span>Average Consultation Duration</span>
              </div>
              <div className="t-stat-pill">
                <strong className="text-royal">Zero</strong>
                <span>Hidden In-Clinic Fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Download App Section */}
      <DownloadSection />
    </div>
  )
}
