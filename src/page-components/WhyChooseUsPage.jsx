'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Users,
  Lock,
  FileCheck,
  Zap,
  TrendingUp,
  HeartPulse,
  ArrowRight,
  Sparkles,
  Tag,
  Star,
  Wrench,
  PenLine,
  Receipt,
  BookOpen,
} from 'lucide-react'
import ECGLine from '../components/ECGLine'

// Deep comparative matrix: DocMotez vs Traditional Clinics vs Generic Telehealth
const comparisonRows = [
  {
    feature: 'Physician Credential Verification',
    docmotez: '100% Board-Certified Specialists with verified hospital affiliations',
    traditional: 'High quality but difficult to verify before booking',
    generic: 'Often unvetted medical assistants or rotating junior staff',
  },
  {
    feature: 'Average Waiting Room Delay',
    docmotez: 'Under 10 minutes with algorithmic queue triage',
    traditional: '45 to 90 minutes in physical waiting rooms',
    generic: 'Variable; frequent bot delays or disconnected calls',
  },
  {
    feature: 'Portability of Medical Records (EHR)',
    docmotez: '256-bit encrypted cloud vault owned entirely by the patient',
    traditional: 'Fragmented paper archives trapped in individual clinic basements',
    generic: 'Siloed data that cannot be exported to third-party specialists',
  },
  {
    feature: 'Integrated Diagnostic Lab Telemetry',
    docmotez: 'Automated direct sync with accredited pathology laboratories',
    traditional: 'Manual paper printouts requiring in-person collection',
    generic: 'Rarely integrated; patients must re-upload scans manually',
  },
  {
    feature: 'Continuity of Longitudinal Care',
    docmotez: 'Consistent physician pairing for long-term health journeys',
    traditional: 'Good if doctor remains at same clinic',
    generic: 'Random practitioner assigned on every teleconsultation',
  },
  {
    feature: 'Transparent Upfront Pricing',
    docmotez: 'Clear consultation fee displayed before appointment confirmation',
    traditional: 'Surprise bills arriving weeks after consultation',
    generic: 'Hidden subscription fees or out-of-network surprises',
  },
]


export default function WhyChooseUsPage() {
  return (
    <div className="page-wrapper why-choose-page-wrapper">
      {/* 1. Header Banner */}
      <section className="page-banner-section why-choose-banner-section">
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="page-banner-content">
            <div className="subhead-pill page-banner-pill-white">
              <span className="gold-dot"></span>
              <span>THE CLINICAL ADVANTAGE</span>
            </div>
            <h1 className="page-banner-title heading-playfair page-banner-title-white">
              Why Doctors & Patients <br />
              <span className="highlight-text-gold">Trust DocMotez.</span>
            </h1>
            <p className="page-banner-subtitle page-banner-subtitle-white">
              We did not build another generic tele-doctor app. We engineered a robust,
              institution-grade medical infrastructure that prioritizes clinical precision,
              patient privacy, and transparent healthcare outcomes.
            </p>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 3, marginTop: '24px' }}>
          <ECGLine height={35} />
        </div>
      </section>

      {/* 2. Why Choose Us — 8 Reason Cards */}
      <section className="wcu-cards-section">
        <div className="container">
          <div className="section-head-center" style={{ marginBottom: '52px' }}>
            <h2 className="wcu-cards-main-heading heading-playfair">
              Why <span className="highlight-text-gold">Choose</span> Us?
            </h2>
            <p className="section-desc-center">
              A reliable clinical partner delivering quality, value, and expertise
              for a seamless healthcare experience.
            </p>
          </div>

          <div className="wcu-cards-grid">
            {[
              {
                icon: Award,
                title: 'Quality',
                desc: 'If your offering provides superior quality compared to competitors, highlighting this can be compelling.',
              },
              {
                icon: Tag,
                title: 'Price',
                desc: 'Competitive pricing or value for money can be a significant deciding factor.',
              },
              {
                icon: Star,
                title: 'Reputation',
                desc: 'A strong reputation for reliability, trustworthiness, and customer satisfaction can set you apart.',
              },
              {
                icon: ShieldCheck,
                title: 'Expertise',
                desc: 'Demonstrating expertise, knowledge, and experience in your field can instill confidence in potential customers.',
              },
              {
                icon: Wrench,
                title: 'Customization',
                desc: 'Providing tailored solutions or personalized experiences can appeal to customers looking for specific needs or preferences.',
              },
              {
                icon: PenLine,
                title: 'Write for Us',
                desc: 'Ease of use, accessibility, and convenience can be major selling points. Offering convenient features such as online ordering.',
              },
              {
                icon: Receipt,
                title: 'Accounts & Billing',
                desc: 'Highlighting innovative features, technology, or approaches can differentiate you from competitors and appeal to customers seeking cutting-edge solutions.',
              },
              {
                icon: BookOpen,
                title: 'Documentation',
                desc: 'Exceptional customer service, including responsiveness, helpfulness, and support, can create positive experiences and foster loyalty.',
              },
            ].map((card, idx) => (
              <div key={card.title} className={`wcu-reason-card ${(idx + Math.floor(idx / 4)) % 2 === 0 ? 'wcu-card-blue' : 'wcu-card-gold'}`}>
                <div className="wcu-corner-accent"></div>
                <div className="wcu-reason-icon">
                  <card.icon size={30} />
                </div>
                <h3 className="wcu-reason-title">{card.title}</h3>
                <p className="wcu-reason-desc">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Comparative Matrix */}
      <section className="comparison-table-section">
        <div className="container">
          <div className="section-head-center">
            <div className="subhead-pill">
              <span className="gold-dot"></span>
              <span>OBJECTIVE CLINICAL COMPARISON</span>
            </div>
            <h2 className="section-title-large heading-playfair">
              How DocMotez Sets a New Standard
            </h2>
            <p className="section-desc-center">
              Compare our verified physician ecosystem against traditional legacy clinics
              and mass-market telehealth platforms.
            </p>
          </div>

          <div className="comparison-table-container">
            <div className="comp-table-header">
              <div className="comp-col-feature">Clinical Capability</div>
              <div className="comp-col-docmotez">
                <div className="docmotez-badge-header">
                  <span className="dot-gold"></span>
                  <strong>DocMotez</strong>
                </div>
              </div>
              <div className="comp-col-other">Legacy Clinic Systems</div>
              <div className="comp-col-other">Generic Telehealth Apps</div>
            </div>

            <div className="comp-table-body">
              {comparisonRows.map((row, idx) => (
                <div key={row.feature} className={`comp-table-row ${idx % 2 === 0 ? 'row-even' : ''}`}>
                  <div className="comp-cell-feature">
                    <strong>{row.feature}</strong>
                  </div>

                  <div className="comp-cell-docmotez">
                    <div className="cell-content-check">
                      <CheckCircle2 size={18} className="text-royal flex-shrink-0" />
                      <span>{row.docmotez}</span>
                    </div>
                  </div>

                  <div className="comp-cell-other">
                    <span className="cell-dim">{row.traditional}</span>
                  </div>

                  <div className="comp-cell-other">
                    <span className="cell-dim">{row.generic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Security & Compliance Guarantee */}
      <section className="security-guarantee-section">
        <div className="container">
          <div className="security-box-navy">
            <div className="security-grid">
              <div className="security-text-col">
                <span className="subhead-pill-white">
                  <span className="gold-dot"></span>
                  <span>UNCOMPROMISED COMPLIANCE</span>
                </span>
                <h2 className="security-title heading-playfair">
                  Built to Withstand the Most Rigorous Medical Privacy Audits.
                </h2>
                <p className="security-desc">
                  We believe clinical data belongs exclusively to the patient. Our platform
                  maintains strict HIPAA compliance, ISO/IEC 27001 data protection certification,
                  and end-to-end 256-bit encrypted teleconsultation tunnels.
                </p>

                <div className="security-badges-list">
                  <div className="s-badge-item">
                    <ShieldCheck size={18} className="text-gold" />
                    <span>HIPAA Compliant Architecture</span>
                  </div>
                  <div className="s-badge-item">
                    <Lock size={18} className="text-gold" />
                    <span>256-Bit AES Storage Encryption</span>
                  </div>
                  <div className="s-badge-item">
                    <FileCheck size={18} className="text-gold" />
                    <span>FHIR & HL7 Interoperability</span>
                  </div>
                  <div className="s-badge-item">
                    <Award size={18} className="text-gold" />
                    <span>Zero Data Monetization Policy</span>
                  </div>
                </div>
              </div>

              <div className="security-action-col">
                <div className="security-action-box">
                  <HeartPulse size={36} className="text-gold mb-16" />
                  <h3 className="s-box-title">Partner with DocMotez Today</h3>
                  <p className="s-box-sub">
                    Available directly for patients seeking verified medical consultations and
                    clinics modernizing their healthcare infrastructure.
                  </p>
                  <div className="s-box-btns">
                    <Link href="/contact" className="hero-btn-book w-full" style={{ justifyContent: 'center' }}>
                      <span>Schedule Clinical Discovery</span>
                      <ArrowRight size={16} />
                    </Link>
                    <Link href="/services" className="hero-btn-explore w-full" style={{ justifyContent: 'center' }}>
                      <span>Browse All 12 Services</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
