'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
const docmotezLogo = '/logo.png'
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
import DownloadSection from '../components/DownloadSection'
import Testimonials from '../components/Testimonials'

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

          {/* Content overlay — per-slide content */}
          <div className="hero-content-overlay">

            {/* Slide 1 content — no card, white & gold text directly on blue image */}
            <div className={`hero-content-inner hero-slide-content hero-s1${activeSlide === 0 ? ' hero-slide-content-active' : ''}`}>
              {/* Eyebrow */}
              <div className="hero-eyebrow-pill">
                <Sparkles size={14} />
                <span>BEST HEALTH CARE SOLUTIONS</span>
              </div>

              {/* Headline */}
              <h1 className="hero-overlay-title heading-playfair hero-s1-title">
                <span className="hero-overlay-line">Launch Your Virtual Clinic</span>
                <span className="hero-overlay-line hero-s1-gold-line">in Minutes</span>
                <span className="hero-overlay-line hero-s1-sub-line">The Smart Clinical Management Platform</span>
              </h1>

              {/* Subtitle */}
              <p className="hero-overlay-sub hero-s1-desc">
                DocMotez empowers doctors, hospitals, and healthcare providers to deliver seamless patient care —
                from teleconsultation and e-prescriptions to AI-powered scheduling and pharmacy management.
              </p>

              {/* Compliance badges */}
              <div className="hero-overlay-features">
                <div className="hero-feat-item hero-s1-feat">
                  <ShieldCheck size={20} />
                  <span>GDPR<br/>Compliant</span>
                </div>
                <div className="hero-feat-divider hero-feat-divider-white" />
                <div className="hero-feat-item hero-s1-feat">
                  <Lock size={20} />
                  <span>HIPAA<br/>Compliant</span>
                </div>
                <div className="hero-feat-divider hero-feat-divider-white" />
                <div className="hero-feat-item hero-s1-feat">
                  <CheckCircle2 size={20} />
                  <span>ABDM<br/>Aligned</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="hero-overlay-btns">
                <Link href="/contact" className="hero-btn-book hero-btn-book-white">
                  <CalendarDays size={17} />
                  <span>Get Started Free</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/services" className="hero-btn-explore hero-btn-explore-white">
                  <Zap size={17} />
                  <span>See All Features</span>
                </Link>
              </div>
            </div>

            {/* Slide 2 — image only, no text overlay */}

          </div>

          {/* Dot indicators — inside track so bottom:24px anchors to slides area */}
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

        </div>{/* end hero-slides-track */}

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
          <ECGLine height={45} />
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="who-we-are-section">
        <div className="container who-we-are-grid">

          {/* Left: text */}
          <motion.div
            className="wwa-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wwa-pill">WHO WE ARE</div>
            <h2 className="wwa-heading heading-playfair">
              Seamless Solutions for Modern Health Care
            </h2>
            <p className="wwa-body">
              At DocMotez, we offer a comprehensive suite of integrated digital health tools
              designed to streamline healthcare delivery, enhance patient engagement, and improve
              overall health outcomes. Our platform seamlessly connects patients, healthcare
              providers, and pharmacists, creating a unified ecosystem for efficient and seamless
              prescription management. These solutions aim to improve the overall delivery of care
              by leveraging technology, streamlined workflows, and innovative practices.
            </p>
            <Link href="/services" className="hero-btn-book" style={{ marginTop: '8px', width: 'fit-content' }}>
              <Stethoscope size={17} />
              <span>Explore All Services</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right: doctor image */}
          <motion.div
            className="wwa-doctor-col"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/wwa-doctor.png" alt="DocMotez healthcare solutions" className="wwa-doctor-img" data-no-outline />
          </motion.div>

        </div>
      </section>

      {/* 2b. AI-Powered Appointments — below Who We Are */}
      <section className="ai-appt-section ai-appt-section-white">
        <div className="container ai-appt-grid">
          {/* Left: image */}
          <motion.div
            className="ai-appt-visual"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="/ai-appointments.png"
              alt="AI-Powered Appointment Scheduling — DocMotez"
              className="ai-appt-img"
            />
          </motion.div>

          {/* Right: content */}
          <motion.div
            className="ai-appt-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ai-appt-pill ai-appt-pill-white">GET INVOLVED</div>
            <h2 className="ai-appt-heading heading-playfair ai-appt-heading-dark">
              AI-Powered <span className="text-gold">Appointments</span>
            </h2>
            <p className="ai-appt-body ai-appt-body-dark">
              AI Assistant recognises related phrases in incoming messages and automatically schedules
              appointments and conference rooms based on attendee responses. Using the Online
              Appointment Scheduling tool, you can book appointments and inform your clients or team
              members in advance by pushing real-time notifications.
            </p>
            <ul className="ai-appt-features ai-appt-features-dark">
              <li>
                <span className="ai-feat-dot" />
                Tailored scheduling based on the client's time zone — calendars are sent automatically
                in their local time.
              </li>
              <li>
                <span className="ai-feat-dot" />
                Customers receive smart reminders at specific time intervals before their appointment.
              </li>
              <li>
                <span className="ai-feat-dot" />
                Designed to improve efficiency, accuracy, and user experience for businesses and patients.
              </li>
            </ul>
            <div className="ai-appt-actions">
              <Link href="/contact" className="hero-btn-book">
                <CalendarDays size={17} />
                <span>Book Appointment</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="hero-btn-explore">
                <span>Learn More</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Key Pillars of Clinical Excellence */}
      <section className="home-pillars-section">
        <div className="container">
          <motion.div
            className="section-head-center"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="section-title-large heading-playfair">
              How DocMotez Transforms Your Healthcare Journey
            </h2>
            <p className="section-desc-center">
              Designed by medical professionals to eliminate administrative delays, diagnostic errors,
              and fragmented clinical histories.
            </p>
          </motion.div>

          <div className="home-pillars-grid">
            {[
              { num: '01', title: 'Verified Board Specialists', href: '/about', link: 'View Clinical Governance', desc: 'Every physician passes stringent credential reviews, state licensing validation, and clinical peer reviews before consulting on our platform.' },
              { num: '02', title: 'Interoperable EHR Records', href: '/services', link: 'Explore Health Records', desc: 'Your medical history, imaging scans, and prescriptions travel securely with you. No repeated paperwork or lost diagnostic lab tests.', gold: true },
              { num: '03', title: 'Smart Triage & Zero Queue', href: '/why-choose-us', link: 'See Clinical Outcomes', desc: 'Pre-appointment clinical triage algorithms ensure patients are paired with the exact sub-specialist they need, reducing wait times by up to 74%.' },
            ].map((p, i) => (
              <motion.div
                key={p.num}
                className={`pillar-item-card${p.gold ? ' highlighted-pillar' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className={`pillar-num-badge${p.gold ? ' gold-badge' : ''}`}>{p.num}</div>
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-desc">{p.desc}</p>
                <Link href={p.href} className="pillar-link">
                  <span>{p.link}</span>
                  <ChevronRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Services Overview */}
      <section className="home-services-preview">
        <div className="container">
          <motion.div
            className="split-header-row"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="section-title-large heading-playfair">
                End-to-End Clinical Services
              </h2>
            </div>
            <Link href="/services" className="btn-gold-shine btn-outline-navy">
              <span>View All 12 Services</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="home-services-grid">
            {[
              { title: 'PATIENT MANAGEMENT', desc: 'Once the patient has been added by the clinics, registration is complete. Sign in with ease, access accurate e-prescriptions, and receive real-time appointment confirmations.', tag: 'Patient Portal', icon: <Users size={28} /> },
              { title: 'DOCTOR MANAGEMENT', desc: 'Manage clinical schedules, consultation fees, and patient queues. View all upcoming appointments and modify availability dynamically.', tag: 'Physician Console', icon: <Stethoscope size={28} /> },
              { title: 'BOOK APPOINTMENT', desc: 'Seamless appointment scheduling through web or mobile. Select in-clinic visits or high-quality HIPAA-compliant video consultations.', tag: 'Instant Booking', icon: <CalendarDays size={28} /> },
              { title: 'VIDEO CONSULTATION', desc: 'Secure, encrypted high-definition teleconsultations with adaptive streaming and one-click join from any mobile or desktop device.', tag: 'Encrypted Telehealth', icon: <Heart size={28} /> },
            ].map((srv, i) => (
              <motion.div
                key={srv.title}
                className="home-service-card"
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <motion.div
                  className="srv-icon-wrap"
                  whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
                >
                  {srv.icon}
                </motion.div>
                <span className="card-top-tag">{srv.tag}</span>
                <h3 className="srv-title">{srv.title}</h3>
                <p className="srv-desc">{srv.desc}</p>
                <Link href="/services" className="srv-action">
                  <span>Learn more</span>
                  <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5b. Compliance Badges */}
      <section className="compliance-section">
        <div className="container">
          <motion.div
            className="compliance-header"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="compliance-title heading-playfair">
              Built on <span className="text-gold">Trust</span> &amp; Compliance
            </h2>
            <p className="compliance-subtitle">
              Every layer of DocMotez is designed to meet the highest global and national standards
              for data privacy, healthcare security, and digital health interoperability.
            </p>
          </motion.div>

          <div className="compliance-grid">
            {[
              {
                label: 'GDPR',
                name: 'GDPR Compliance',
                desc: 'We are committed to protecting the privacy rights of all our users, including those in the European Union. Our GDPR compliance measures ensure that we handle personal data with the utmost care and transparency.',
                color: '#277CB9',
                bg: 'rgba(39,124,185,0.08)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                ),
              },
              {
                label: 'HIPAA',
                name: 'HIPAA Compliance',
                desc: 'We understand that the privacy and security of health information is paramount. Our commitment to HIPAA (Health Insurance Portability and Accountability Act) compliance is woven into every aspect of our platform.',
                color: '#EBA71E',
                bg: 'rgba(235,167,30,0.08)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M12 8v4M10 10h4"/>
                  </svg>
                ),
              },
              {
                label: 'ABDM',
                name: 'ABDM Compliance',
                desc: 'DocMotez is fully committed to supporting India\'s Ayushman Bharat Digital Mission (ABDM). We have aligned our platform with ABDM guidelines to contribute to the creation of a comprehensive digital health ecosystem in India.',
                color: '#16a34a',
                bg: 'rgba(22,163,74,0.08)',
                icon: (
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                ),
              },
            ].map((c, i) => (
              <motion.div
                key={c.label}
                className="compliance-card"
                style={{ '--c-color': c.color, '--c-bg': c.bg }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <div className="compliance-icon-wrap">
                  {c.icon}
                </div>
                <div className="compliance-badge-label">{c.label}</div>
                <h3 className="compliance-card-title">{c.name}</h3>
                <p className="compliance-card-desc">{c.desc}</p>
                <div className="compliance-verified">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span>Verified &amp; Active</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats row */}
          <div className="compliance-stats-row">
            {[
              { num: '50k+', label: 'HAPPY PATIENTS' },
              { num: '150+', label: 'SPECIALIST DOCTORS' },
              { num: '10+',  label: 'LOCATIONS' },
            ].map((s) => (
              <div key={s.label} className="compliance-stat-item">
                <span className="compliance-stat-num">{s.num}</span>
                <span className="compliance-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us Teaser Banner */}
      <section className="home-why-teaser">
        <div className="container">
          <motion.div
            className="teaser-box-ice"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="teaser-content">
              <h2 className="heading-playfair teaser-heading">
                Why 50,000+ Patients and 500+ Doctors Rely on DocMotez
              </h2>
              <p className="teaser-body">
                Unlike generic teleconsultation apps that use anonymous medical assistants,
                DocMotez provides direct access to fully licensed senior specialists with verified
                clinical credentials and hospital privileges.
              </p>
              <div className="teaser-actions">
                <Link href="/why-choose-us" className="btn-gold-shine btn-primary-blue">
                  <span>Explore Full Comparison</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-gold-shine btn-outline-navy">
                  <span>Speak With Clinical Advisor</span>
                </Link>
              </div>
            </div>
            <div className="teaser-stats-col">
              {[
                { val: '99.8%', label: 'Clinical Accuracy Index', gold: false },
                { val: '14 Min', label: 'Average Consultation Duration', gold: true },
                { val: 'Zero', label: 'Hidden In-Clinic Fees', gold: false },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  className="t-stat-pill"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                >
                  <strong className={s.gold ? 'text-gold' : 'text-royal'}>{s.val}</strong>
                  <span>{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 8. Download App Section */}
      <DownloadSection />
    </div>
  )
}
