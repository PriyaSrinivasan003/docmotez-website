'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ShieldCheck,
  Award,
  Users,
  Target,
  HeartHandshake,
  FileCheck,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  Building2,
  MapPin,
  GraduationCap,
  Telescope,
  Flag,
  MessageSquare,
  Pill,
  Smartphone,
  Lock,
  Settings,
  UserCircle,
  TrendingUp,
  Star,
} from 'lucide-react'
import ECGLine from '../components/ECGLine'

const leadershipTeam = [
  {
    name: 'Dr. Alexander Vance',
    role: 'Co-Founder & Chief Medical Officer',
    credentials: 'MD, FACC, FSCAI',
    bio: 'Former Chief of Interventional Cardiology with over 18 years of clinical leadership across premier university medical centers. Championing standardized telemedicine protocols.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=700&auto=format&fit=crop',
    affiliations: 'Fellow of American College of Cardiology',
  },
  {
    name: 'Dr. Sarah Al-Mansoor',
    role: 'Head of Clinical Governance & Triage',
    credentials: 'MD, FAAN, Consultant Neurologist',
    bio: 'Over 14 years in academic neurology and health informatics. Directs the DocMotez clinical audit committee and clinician licensing credentialing board.',
    image: 'https://images.unsplash.com/photo-1594824813583-b5413346b026?q=80&w=700&auto=format&fit=crop',
    affiliations: 'Royal College of Physicians (UK) Fellow',
  },
  {
    name: 'Dr. Marcus Reynolds',
    role: 'Director of Pediatric Healthcare & Outreach',
    credentials: 'MD, FAAP, Pediatric Medicine',
    bio: 'Pioneered digital health initiatives across 40+ regional clinics, focusing on preventative child health, immunizations, and family health management.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=700&auto=format&fit=crop',
    affiliations: 'American Academy of Pediatrics Member',
  },
]

export default function AboutPage() {
  const mvgGridRef = useRef(null)

  useEffect(() => {
    const grid = mvgGridRef.current
    if (!grid) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          grid.querySelectorAll('.mvg-card').forEach((card) => {
            card.classList.add('mvg-card-animate')
          })
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page-wrapper about-page-wrapper">
      {/* 1. About Hero Banner — Full Width */}
      <section className="about-hero-banner-section">
        <div className="about-hero-banner-wrap">
          {/* Background image — right half doctors photo */}
          <img
            src="/about-hero-banner.png"
            alt="DocMotez Medical Team"
            className="about-hero-banner-bg"
          />

          {/* Left content overlay */}
          <div className="about-hero-banner-overlay">
            <div className="about-hero-banner-inner">
              {/* Pill tag */}
              <div className="about-hero-pill">
                <span className="about-hero-pill-dot"></span>
                <span>About DocMotez</span>
              </div>

              {/* Main heading */}
              <h1 className="about-hero-heading heading-playfair">
                <span className="about-hero-heading-blue">About </span>
                <span className="about-hero-heading-gold">Us</span>
              </h1>

              {/* Sub heading */}
              <p className="about-hero-subheading heading-playfair">
                Your Trusted <span className="about-hero-subheading-gold">Clinical Partner</span>
              </p>

              {/* Description */}
              <p className="about-hero-desc">
                Bridging the gap between doctors and patients<br />
                with innovation, care and trust.
              </p>

              {/* ECG heartbeat line */}
              <div className="about-hero-ecg-row">
                <svg width="180" height="40" viewBox="0 0 180 40" fill="none" className="about-hero-ecg-svg">
                  <path
                    d="M0 22 L30 22 L36 22 L42 8 L50 34 L58 6 L66 36 L72 22 L84 22"
                    stroke="#EBA71E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {/* Heart icon center */}
                  <circle cx="104" cy="20" r="14" fill="none" stroke="#EBA71E" strokeWidth="1.5" />
                  <path
                    d="M104 26 C104 26 97 21 97 16.5 C97 14 99 12 101.5 12 C102.9 12 104 13.2 104 13.2 C104 13.2 105.1 12 106.5 12 C109 12 111 14 111 16.5 C111 21 104 26 104 26Z"
                    fill="#277CB9"
                  />
                  <path
                    d="M124 22 L140 22 L146 22 L152 10 L160 32 L168 4 L174 22 L180 22"
                    stroke="#EBA71E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are + Stats */}
      <section className="about-who-section">
        <div className="container">
          <div className="about-who-grid">
            {/* Left — text */}
            <div className="about-who-text">
              <div className="subhead-pill">
                <span className="gold-dot"></span>
                <span>WHO WE ARE</span>
              </div>
              <h2 className="section-title-large heading-playfair">
                We Are Best Among <span className="highlight-text-royal">Others</span>
              </h2>
              <p className="lead-paragraph">
                DocMotez is at the forefront of healthcare communication, founded in 2024 with a
                mission to connect healthcare providers, pharmacists, and patients through
                technology-driven solutions that improve patient outcomes.
              </p>
              <div className="about-who-bullets">
                <div className="about-who-bullet">
                  <CheckCircle2 size={18} className="text-royal" />
                  <span>A team of skilled, experienced healthcare technology professionals</span>
                </div>
                <div className="about-who-bullet">
                  <CheckCircle2 size={18} className="text-gold" />
                  <span>Patient satisfaction as the core priority in every feature we build</span>
                </div>
                <div className="about-who-bullet">
                  <CheckCircle2 size={18} className="text-royal" />
                  <span>Proven positive outcomes backed by real patient testimonials</span>
                </div>
              </div>
            </div>

            {/* Right — stats */}
            <div className="about-who-stats">
              {[
                { number: '50K+', label: 'Registered Patients', icon: Users, color: 'blue' },
                { number: '20K+', label: 'Active Users', icon: TrendingUp, color: 'gold' },
                { number: '50+',  label: 'Partner Clinics', icon: Building2, color: 'blue' },
              ].map((stat) => (
                <div key={stat.label} className={`about-stat-card about-stat-card-${stat.color}`}>
                  <div className={`about-stat-icon-box about-stat-icon-${stat.color}`}>
                    <stat.icon size={26} />
                  </div>
                  <div className="about-stat-num">{stat.number}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 3. Mission, Vision & Goal Cards */}
      <section className="about-mission-section">
        <div className="mvg-bg-wrapper">
          <div className="container">
            <div className="section-head-center" style={{ marginBottom: '72px' }}>
              <h2 className="section-title-large heading-playfair" style={{ color: '#172C3B' }}>
                Mission, Vision &amp; Goal
              </h2>
            </div>

            <div className="mvg-cards-grid" ref={mvgGridRef}>
              {/* Mission */}
              <div className="mvg-card">
                <div className="mvg-badge mvg-badge-blue">
                  <Target size={32} color="#fff" strokeWidth={2} />
                </div>
                <h3 className="mvg-title">Mission</h3>
                <p className="mvg-text">
                  DocMotez is committed to developing innovative tools and platforms that bridge
                  communication gaps between healthcare providers, pharmacists, and patients,
                  fostering collaboration and improving the overall quality of healthcare delivery.
                </p>
              </div>

              {/* Vision */}
              <div className="mvg-card mvg-card-center">
                <div className="mvg-badge mvg-badge-purple">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/>
                    <line x1="12" y1="2" x2="12" y2="1"/>
                    <line x1="12" y1="23" x2="12" y2="22"/>
                    <line x1="4.22" y1="4.22" x2="4.93" y2="4.93"/>
                    <line x1="19.07" y1="19.07" x2="19.78" y2="19.78"/>
                  </svg>
                </div>
                <h3 className="mvg-title">Vision</h3>
                <p className="mvg-text">
                  To revolutionize healthcare communication, creating a seamlessly connected
                  ecosystem that enhances patient care and outcomes across every touchpoint
                  of the clinical journey.
                </p>
              </div>

              {/* Goal */}
              <div className="mvg-card">
                <div className="mvg-badge mvg-badge-orange">
                  <TrendingUp size={32} color="#fff" strokeWidth={2} />
                </div>
                <h3 className="mvg-title">Goal</h3>
                <p className="mvg-text">
                  DocMotez aims to implement integrated communication platforms that connect
                  healthcare providers, pharmacists, and patients seamlessly — enhancing
                  information sharing, streamlining prescriptions, and empowering patients
                  with easy access to their healthcare information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What We Offer */}
      <section className="about-offers-section">
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: '48px' }}>
            <div className="subhead-pill">
              <span className="gold-dot"></span>
              <span>OUR SOLUTIONS</span>
            </div>
            <h2 className="section-title-large heading-playfair">What We Offer</h2>
            <p className="section-desc-center">
              A comprehensive digital healthcare ecosystem designed to bridge every gap in
              modern clinical communication and patient management.
            </p>
          </div>

          <div className="about-offers-grid">
            {[
              {
                icon: MessageSquare,
                title: 'Integrated Communication Platform',
                color: 'blue',
                bullets: [
                  'Real-time messaging between providers and patients',
                  'Secure HIPAA-compliant video consultations',
                  'Collaborative care-planning tools for multidisciplinary teams',
                ],
              },
              {
                icon: Pill,
                title: 'Pharmacy Integration Suite',
                color: 'gold',
                bullets: [
                  'Direct connection between providers and pharmacies',
                  'Inventory management and stock tracking',
                  'End-to-end prescription fulfillment tracking',
                ],
              },
              {
                icon: UserCircle,
                title: 'Patient Portal',
                color: 'blue',
                bullets: [
                  'Instant access to personal health records and history',
                  'Self-service appointment scheduling',
                  'Digital e-prescriptions delivered directly to pharmacy',
                ],
              },
              {
                icon: Smartphone,
                title: 'Mobile Applications',
                color: 'gold',
                bullets: [
                  'DocMotez Patient App — manage your health on the go',
                  'DocMotez Provider App — clinical dashboard for doctors',
                  'Available on Google Play for Android devices',
                ],
              },
              {
                icon: Lock,
                title: 'Data Security & Compliance',
                color: 'blue',
                bullets: [
                  'HIPAA-compliant data storage and transmission',
                  'Regular security audits and penetration testing',
                  'End-to-end encryption and role-based access control',
                ],
              },
              {
                icon: Settings,
                title: 'Customization & Integration',
                color: 'gold',
                bullets: [
                  'Tailored solutions for each healthcare organisation',
                  'Seamless EMR / EHR system integration',
                  'Ongoing technical support and staff training',
                ],
              },
            ].map((offer) => (
              <div key={offer.title} className={`about-offer-card about-offer-card-${offer.color}`}>
                <div className={`about-offer-icon-box about-offer-icon-${offer.color}`}>
                  <offer.icon size={26} />
                </div>
                <h3 className="about-offer-title">{offer.title}</h3>
                <ul className="about-offer-bullets">
                  {offer.bullets.map((b) => (
                    <li key={b} className="about-offer-bullet">
                      <CheckCircle2 size={14} className={offer.color === 'blue' ? 'text-royal' : 'text-gold'} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 5. Core Values */}
      <section className="about-values-section">
        <div className="container">
          <div className="section-head-center">
            <div className="subhead-pill">
              <span className="gold-dot"></span>
              <span>CORE PRINCIPLES</span>
            </div>
            <h2 className="section-title-large heading-playfair">
              The Principles That Guide Every Decision
            </h2>
          </div>

          <div className="values-grid">
            {[
              {
                title: 'Evidence-Based Medicine',
                desc: 'All clinical pathways, treatment recommendations, and triage logic are anchored in peer-reviewed medical science.',
              },
              {
                title: 'Patient Privacy Sovereignty',
                desc: 'Your health records are strictly confidential. We never monetize, sell, or compromise your personal healthcare records.',
              },
              {
                title: 'Clinical Equity & Inclusivity',
                desc: 'Accessible across multiple devices and languages, DocMotez is designed to serve diverse community healthcare needs.',
              },
              {
                title: 'Clinician Wellbeing',
                desc: 'By automating insurance paperwork, billing, and queue management, we allow physicians to focus on what matters: healing.',
              },
            ].map((val) => (
              <div key={val.title} className="value-item-card">
                <h4 className="value-title">{val.title}</h4>
                <p className="value-desc">{val.desc}</p>
              </div>
            ))}
          </div>

          {/* Action CTA */}
          <div className="about-cta-bar">
            <div>
              <h3 className="cta-head">Ready to experience clinical care redefined?</h3>
              <p className="cta-sub">Join thousands of patients taking proactive charge of their health.</p>
            </div>
            <div className="cta-buttons">
              <Link href="/services" className="btn-gold-shine btn-primary-blue">
                <span>Explore Services</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-gold-shine btn-outline-navy">
                <span>Contact Our Clinic</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
