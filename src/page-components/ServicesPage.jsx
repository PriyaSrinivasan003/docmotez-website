'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PhoneCall,
  Calendar,
  Video,
  FileText,
  Pill,
  Activity,
  Users,
  Building2,
  Clock,
  Globe2,
  Mic,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'
import { FaGooglePlay } from 'react-icons/fa'
import ECGLine from '../components/ECGLine'

// Exact 12 services with identical text, paragraphs, bullets and graphics from https://docmotez.com/services/
const docmotezOfficialServices = [
  {
    id: 'patient-management',
    number: '01',
    title: 'Patient Management',
    category: 'Patient Care',
    icon: Users,
    intro: 'Once the patient has been added by the clinics, the patient registrations has been done. The patient can sign in by entering their registered email and password.',
    bullets: [
      'The doctor can prescribe medicines to patients in an easy way. The e-prescription will be an accurate, free and understandable. It prevents prescription errors. Deliver the prescription directly to the pharmacy.',
      'The patient selected day and time slot will be reserved and patient will receive the notification of the successfully added appointment. Patient will receive the confirmation status.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:560/h:400/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/patient-removebg-preview.png',
    fallbackBadge: 'Patient Portal',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'right',
  },
  {
    id: 'doctor-management',
    number: '02',
    title: 'Doctor Management',
    category: 'Clinical Operations',
    icon: Building2,
    intro: 'This app is used by the doctor to manage the details of Doctor, Doctor schedule, consultations fees. It is useful for the doctors to view all his appointments prior at any time. Doctor can change or modify his time based on his availability.',
    bullets: [
      'Doctor management typically refers to the administrative and operational tasks involved in managing healthcare professionals, particularly physicians or doctors, within a healthcare organization or practice.',
      'Comprehensive clinical dashboard to review patient histories, ongoing treatment regimens, and prior consultation records in real time.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:480/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2024/10/online-doctor-concept.png',
    fallbackBadge: 'Doctor Console',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.doctor',
    appLabel: 'Open in Doctor App',
    imagePosition: 'left',
  },
  {
    id: 'book-appointment',
    number: '03',
    title: 'Book Appointment',
    category: 'Patient Care',
    icon: Calendar,
    intro: 'The Appointment and Consultation feature of DocMotez revolutionizes how patients connect with healthcare providers, offering a seamless, user-friendly system for scheduling appointments and conducting virtual consultations.',
    bullets: [
      'Book appointments through web portal, mobile app, or integrated chat interface.',
      'High-quality, HIPAA-compliant video conferencing.',
      'Integration with popular calendar applications (Google Calendar).',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:480/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/8487126_3911465-scaled.jpg',
    fallbackBadge: 'Scheduling Hub',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'right',
  },
  {
    id: 'video-consultation',
    number: '04',
    title: 'Video Consultation',
    category: 'Telehealth',
    icon: Video,
    intro: 'The Video Consultation feature of DocMotez revolutionizes healthcare delivery by providing a secure, user-friendly platform for remote medical consultations. This feature bridges the gap between patients and healthcare providers, offering convenient access to medical expertise regardless of geographical barriers.',
    bullets: [
      'Adaptive streaming to maintain quality across various network conditions. End-to-end encryption for all video calls. Compliance with healthcare privacy regulations.',
      'One-click join for scheduled appointments. Intuitive controls for camera, microphone, and screen sharing.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:720/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/online-doctor-flat-design-b.png',
    fallbackBadge: 'HD Telehealth',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'left',
  },
  {
    id: 'e-prescriptions',
    number: '05',
    title: 'E-PRESCRIPTIONS',
    category: 'Clinical Operations',
    icon: Pill,
    intro: 'E-Prescriptions is a core feature of the DocMotez platform, designed to revolutionize the prescription process by making it faster, more accurate, and more convenient for healthcare providers, pharmacists, and patients alike.',
    bullets: [
      'Healthcare providers can write and send prescriptions from mobile devices. Patients can access their prescription information on-the-go. Push notifications for prescription updates and refill reminders.',
      'By offering E-Prescriptions, DocMotez significantly reduces prescription errors, improves medication adherence, and saves time for healthcare providers, pharmacists, and patients.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:720/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/16693163_5789876.jpg',
    fallbackBadge: 'Digital Rx',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.doctor',
    appLabel: 'Open in Doctor App',
    imagePosition: 'right',
  },
  {
    id: 'my-vitals',
    number: '06',
    title: 'My Vitals',
    category: 'Patient Care',
    icon: Activity,
    intro: 'My Vitals Management is a cutting-edge feature of the DocMotez platform, designed to empower patients in monitoring and managing their health while providing healthcare providers with real-time, accurate patient data.',
    bullets: [
      'Monitor blood pressure, heart rate, temperature, oxygen saturation, and more.',
      'Celebrate milestones and achievements.',
      'Customizable reminders for taking measurements. Alerts for patients and providers when vitals are out of normal range. Medication reminders linked to vital sign schedules.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:484/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2024/10/vital2.png',
    fallbackBadge: 'Vital Telemetry',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'left',
  },
  {
    id: 'family-management',
    number: '07',
    title: 'Family Management',
    category: 'Patient Care',
    icon: Users,
    intro: 'The Family Management feature of DocMotez is designed to streamline healthcare coordination for families, making it easier for users to manage health information, appointments, and care for their loved ones. This comprehensive tool empowers family caregivers with the resources they need to ensure the best possible care for every family member.',
    bullets: [
      'Customizable relationships (e.g., parent, child, spouse, grandparent). Centralized storage of health records for all family members.',
      'Schedule and manage appointments for all family members.',
      'Initiate video consultations for any family member.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:720/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/26520466_7226832.jpg',
    fallbackBadge: 'Family Care',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'right',
  },
  {
    id: 'pharmacy-management',
    number: '08',
    title: 'Pharmacy Management',
    category: 'Clinical Operations',
    icon: Pill,
    intro: 'The Pharmacy Management feature of DocMotez is a comprehensive solution designed to optimize pharmacy operations, enhance patient care, and facilitate seamless communication between pharmacists, healthcare providers, and patients.',
    bullets: [
      'Inventory Management & Real-time stock tracking',
      'Prescription Refill Management & Automated processing',
      'Reporting and Analytics for operational efficiency',
      'Mobile App for Pharmacists with direct prescription verification',
      'Patient Profiles with past allergy checks and medication histories',
      'Streamlined Billings with itemized dispensing invoices',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:480/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/tiny-pharmacist-with-pills-vitamins-flat-vector-illustration-doctors-writing-prescriptions-antibiotics-working-together-helping-patients-cure-pharmacy-business-drugstore-concept-b.png',
    fallbackBadge: 'Pharmacy Operations',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.doctor',
    appLabel: 'Open in Doctor App',
    imagePosition: 'left',
  },
  {
    id: 'health-records',
    number: '09',
    title: 'Health Records',
    category: 'Health Records',
    icon: FileText,
    intro: 'The Health Records feature of DocMotez is a state-of-the-art, comprehensive electronic health record (EHR) system designed to securely store, manage, and share patient health information. It serves as the cornerstone of the DocMotez platform, facilitating seamless communication between patients, healthcare providers, and other authorized stakeholders.',
    bullets: [
      'Electronic health records offer advantages such as accessibility, interoperability between healthcare providers, and the ability to integrate clinical decision support tools to improve patient care.',
      'Encrypted cloud storage with multi-device synchronization, ensuring all laboratory diagnostics, radiological imaging, and doctor summaries remain readily accessible.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:500/h:500/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2024/10/health1-removebg-preview-1.png',
    fallbackBadge: 'EHR Cloud System',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'right',
  },
  {
    id: 'schedules-management',
    number: '10',
    title: 'Schedules Management',
    category: 'Clinical Operations',
    icon: Clock,
    intro: 'The Schedule Management for Doctors feature in DocMotez is a powerful, intuitive tool designed to help healthcare providers optimize their time, streamline their practice, and improve patient care. This feature offers a comprehensive suite of scheduling tools tailored to the unique needs of medical professionals.',
    bullets: [
      'Automated scheduling based on doctor’s preferences and availability. Integration with patient data for appropriate time allocation.',
      'Seamless scheduling of virtual consultations. Easy toggling between in-person and virtual appointment modes.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:612/h:510/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2024/10/schedule.jpg',
    fallbackBadge: 'Provider Rosters',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.doctor',
    appLabel: 'Open in Doctor App',
    imagePosition: 'left',
  },
  {
    id: 'multilingual-access',
    number: '11',
    title: 'Multilingual Access',
    category: 'Universal Access',
    icon: Globe2,
    intro: 'Multilingual access ensures an application can serve users who speak different languages, improving accessibility, user experience, and global reach.',
    bullets: [
      'Electronic health records offer advantages such as accessibility, interoperability between healthcare providers, and the ability to integrate clinical decision support tools to improve patient care.',
      'Provides intuitive language selection ensuring patients from various regional and demographic backgrounds can navigate their medical care without language friction.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:720/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/7705999_3679441.jpg',
    fallbackBadge: 'Global Dialects',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'right',
  },
  {
    id: 'ai-powered-voice-over',
    number: '12',
    title: 'AI-Powered Voice-Over',
    category: 'Innovation',
    icon: Mic,
    intro: 'AI-powered voice over technologies have revolutionized the way voice overs are created and used.',
    bullets: [
      'Cost-effective: Reduced costs compared to traditional voice over recording.',
      'Time-efficient: Quick turnaround times, often in minutes or hours.',
      'Scalability: Easily generate multiple voices, languages, and styles.',
    ],
    image: 'https://mle14q4hkq33.i.optimole.com/w:720/h:542/q:mauto/ig:avif/https://docmotez.com/wp-content/uploads/2025/01/people-with-mobile-phones-using-smart-voice-assistant-software-man-woman-near-screen-with-microphone-soundwaves-sound-recording-app-interface-ai-technology-concept-b.png',
    fallbackBadge: 'AI Speech Tech',
    appLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    appLabel: 'Open in Patient App',
    imagePosition: 'left',
  },
]

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Patient Care', 'Clinical Operations', 'Telehealth', 'Health Records', 'Universal Access']

  const filteredServices = docmotezOfficialServices.filter((s) => {
    if (activeCategory === 'All') return true
    return s.category === activeCategory
  })

  return (
    <div className="page-wrapper services-page-wrapper">
      {/* 1. Banner */}
      <section className="page-banner-section services-banner-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-banner-content">
            <div className="subhead-pill page-banner-pill-white">
              <span className="gold-dot"></span>
              <span>DOCMOTEZ HEALTHCARE SUITE</span>
            </div>
            <h1 className="page-banner-title heading-playfair page-banner-title-white">
              Our <span className="highlight-text-gold">Services</span>
            </h1>
            <p className="page-banner-subtitle page-banner-subtitle-white">
              Take control of your health journey with our DocMotez mobile application. Download the app now and start your path to a healthier, happier you.
            </p>
            <div className="services-banner-actions">
              <a
                href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shine btn-gold-accent banner-cta-btn"
              >
                <FaGooglePlay size={16} />
                <span>Doctor Clinical App</span>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shine btn-primary-blue banner-cta-btn"
              >
                <FaGooglePlay size={16} />
                <span>Download Patient App</span>
              </a>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <ECGLine height={40} className="mt-20" />
        </div>
      </section>

      {/* Category Filter — below banner */}
      <div className="services-filter-bar-wrapper">
        <div className="container">
          <div className="services-nav-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`svc-filter-chip ${activeCategory === cat ? 'svc-filter-chip-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Official 12 Services Detailed Alternating Sections (Exact Content from docmotez.com/services/) */}
      <section className="official-services-body-section">
        <div className="container">
          <div className="official-services-stack">
            {filteredServices.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  className={`official-service-row ${isEven ? 'service-row-standard' : 'service-row-reverse'}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Text Column */}
                  <div className="official-service-text-col">
                    <div className="service-number-pill">
                      <span className="svc-num">{service.number}</span>
                      <span className="svc-category-label">{service.category}</span>
                    </div>

                    <div className="service-header-with-icon">
                      <div className="svc-icon-bubble">
                        <Icon size={24} />
                      </div>
                      <h2 className="official-service-title heading-playfair">
                        {service.title}
                      </h2>
                    </div>

                    <div className="official-service-gold-divider"></div>

                    <p className="official-service-intro-p">
                      {service.intro}
                    </p>

                    <div className="official-service-bullets-list">
                      {service.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="official-bullet-item">
                          <CheckCircle2 size={18} className="text-royal bullet-icon-check" />
                          <p className="bullet-text">{bullet}</p>
                        </div>
                      ))}
                    </div>

                    <div className="official-service-action-row">
                      <Link
                        href="/contact"
                        className="btn-gold-shine btn-primary-blue service-action-btn"
                      >
                        <span>Consult About This Service</span>
                        <ArrowRight size={16} />
                      </Link>

                      <a
                        href={service.appLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-shine btn-outline-navy service-action-btn"
                      >
                        <FaGooglePlay size={14} />
                        <span>{service.appLabel}</span>
                      </a>
                    </div>
                  </div>

                  {/* Image Graphic Column with authentic visual asset */}
                  <div className="official-service-visual-col">
                    <div className="service-visual-card-frame">
                      <div className="service-visual-aura"></div>
                      <img
                        src={service.image}
                        alt={`DocMotez - ${service.title}`}
                        className="service-official-illustration"
                        onError={(e) => {
                          // Fallback to high quality medical photo if external hotlink is restricted
                          e.target.src = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=720&auto=format&fit=crop'
                        }}
                      />
                      <div className="service-visual-floating-tag">
                        <ShieldCheck size={16} className="text-royal" />
                        <span>{service.fallbackBadge}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Exact Bottom CTA matching docmotez.com/services/ */}
      <section className="official-services-bottom-cta">
        <div className="container">
          <div className="official-cta-navy-banner">
            <div className="official-cta-content">
              <span className="subhead-pill-white">
                <span className="gold-dot"></span>
                <span>DocMotez CLINICAL CARE</span>
              </span>

              {/* Exact H6/H2 heading from docmotez.com/services/ */}
              <h2 className="official-cta-heading heading-playfair">
                Your health journey is important to us, <br />
                <span className="text-gold">Contact us today.</span>
              </h2>

              <p className="official-cta-subtext">
                Whether you are a patient seeking rapid specialized consultations, a physician
                modernizing clinical schedules, or a hospital managing enterprise queues,
                DocMotez provides end-to-end medical partnership.
              </p>

              <div className="official-cta-button-cluster">
                <Link href="/contact" className="hero-btn-book cta-lg-btn">
                  <span>Contact Us Today</span>
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn-explore cta-lg-btn"
                >
                  <FaGooglePlay size={18} />
                  <span>Download Mobile App</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
