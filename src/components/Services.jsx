'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarCheck,
  UserCheck,
  FileText,
  Video,
  Pill,
  FlaskConical,
  Building2,
  Users,
  BellRing,
  CreditCard,
  BarChart3,
  Globe2,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react'

// All 12 documented services from https://docmotez.com/services/
const clinicalServices = [
  {
    id: 'appointments',
    title: 'Appointment Booking',
    desc: 'Instant online scheduling system that connects patients to verified doctors with synchronized calendar slots.',
    icon: CalendarCheck,
    tag: 'Core Feature',
  },
  {
    id: 'profiles',
    title: 'Doctor Profiles',
    desc: 'Exhaustive medical profiles detailing clinical qualifications, board certifications, specialties, and patient ratings.',
    icon: UserCheck,
    tag: 'Verified Credentials',
  },
  {
    id: 'records',
    title: 'Medical Records (EHR)',
    desc: 'HIPAA-grade encrypted digital storage for medical histories, diagnosis summaries, and clinical test archives.',
    icon: FileText,
    tag: '256-Bit Encrypted',
  },
  {
    id: 'telehealth',
    title: 'Video Consultation',
    desc: 'Ultra-low latency, secure HD clinical video visits for remote patient check-ups and diagnostic follow-ups.',
    icon: Video,
    tag: 'Encrypted Telehealth',
  },
  {
    id: 'prescriptions',
    title: 'Prescription Management',
    desc: 'Verified digital e-prescriptions with direct pharmacy dispensing, dosage schedules, and clinical notes.',
    icon: Pill,
    tag: 'Digital Rx',
  },
  {
    id: 'lab',
    title: 'Lab Reports & Diagnostics',
    desc: 'Real-time telemetry integration for pathology reports, radiology scans, and historical biomarker trendlines.',
    icon: FlaskConical,
    tag: 'Automated Sync',
  },
  {
    id: 'clinic-management',
    title: 'Clinic Management',
    desc: 'Comprehensive multi-branch operations system for clinic staff, bed availability, and consulting rooms.',
    icon: Building2,
    tag: 'Enterprise SaaS',
  },
  {
    id: 'queue-system',
    title: 'Patient Queue Management',
    desc: 'Intelligent triage and automated queuing system to minimize in-clinic wait times and optimize patient flow.',
    icon: Users,
    tag: 'Smart Triage',
  },
  {
    id: 'notifications',
    title: 'Notifications & Reminders',
    desc: 'Automated appointment reminders, medication schedule nudges, and clinical follow-up SMS/Push alerts.',
    icon: BellRing,
    tag: 'Smart Alerting',
  },
  {
    id: 'billing',
    title: 'Billing & Digital Payments',
    desc: 'Transparent medical invoicing, insurance pre-authorization support, and secure digital payment gateways.',
    icon: CreditCard,
    tag: 'Secure Invoicing',
  },
  {
    id: 'analytics',
    title: 'Health & Clinical Analytics',
    desc: 'Interactive biomarker dashboards, patient recovery metrics, and aggregate clinical research insights.',
    icon: BarChart3,
    tag: 'Predictive Insights',
  },
  {
    id: 'multilingual',
    title: 'Multi-Language Support',
    desc: 'Comprehensive multi-dialect interfaces ensuring healthcare accessibility for diverse demographic communities.',
    icon: Globe2,
    tag: 'Global Access',
  },
]

export default function Services() {
  const [activeFilter, setActiveFilter] = useState('all')

  return (
    <section id="services" className="services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-center">
          <div className="subhead-pill">
            <span className="gold-dot"></span>
            <span>CLINICAL SOLUTIONS</span>
          </div>
          <h2 className="section-title-large heading-playfair">
            Comprehensive Healthcare Services, <br />
            <span className="highlight-text-royal">Engineered for Reliability.</span>
          </h2>
          <p className="section-desc-center">
            As referenced from the official DocMotez services framework, every module is
            built to streamline clinical workflows for medical practitioners while providing
            transparent care for patients.
          </p>
        </div>

        {/* Services Grid (All 12 Modules) */}
        <div className="services-grid-12">
          {clinicalServices.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                className="service-clinical-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="service-card-top">
                  <div className="service-icon-box">
                    <Icon size={24} />
                  </div>
                  <span className="service-pill-tag">{service.tag}</span>
                </div>

                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>

                <div className="service-card-footer">
                  <span className="service-learn-more">
                    <span>Clinical Specs</span>
                    <ArrowRight size={14} />
                  </span>
                </div>

                {/* Card Accent Border on Hover */}
                <div className="service-gold-hover-line"></div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
