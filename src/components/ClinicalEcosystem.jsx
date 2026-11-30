'use client'
import { motion } from 'framer-motion'
import { UserCheck, Stethoscope, Building2, Check, ArrowRight } from 'lucide-react'

const pillars = [
  {
    icon: UserCheck,
    title: 'For Patients',
    tagline: 'Empowered, Transparent Healthcare',
    desc: 'Access verified specialists, book immediate in-person or video appointments, manage e-prescriptions, and keep all lab results organized securely.',
    points: [
      'Instant booking with verified specialists',
      'Encrypted digital health records & lab sync',
      'Timely medication alerts and triage reminders',
      'Direct messaging and video teleconsults',
    ],
    buttonText: 'Get Patient App',
    buttonLink: 'https://play.google.com/store/apps/details?id=com.docmotez.patient',
    primary: false,
  },
  {
    icon: Stethoscope,
    title: 'For Doctors',
    tagline: 'Modernize Clinical Practice',
    desc: 'Streamline patient consultations, issue digital prescriptions, access comprehensive EHR histories, and eliminate administrative overhead.',
    points: [
      'Smart patient triage and automated queue',
      'Instant e-prescription & diagnostic ordering',
      'Flexible teleconsultation and clinic scheduling',
      'Direct peer referrals and clinical insights',
    ],
    buttonText: 'Get Doctor App',
    buttonLink: 'https://play.google.com/store/apps/details?id=com.docmotez.doctor',
    primary: true,
  },
  {
    icon: Building2,
    title: 'For Clinics & Hospitals',
    tagline: 'Enterprise Operational Scale',
    desc: 'Unify hospital departments, manage multi-doctor rosters, oversee room and bed occupancy, and monitor billing reconciliations seamlessly.',
    points: [
      'Multi-branch clinical operations console',
      'Automated billing and insurance claims support',
      'Resource and doctor duty allocation',
      'Regulatory compliance & aggregated analytics',
    ],
    buttonText: 'Connect Clinic',
    buttonLink: '#services',
    primary: false,
  },
]

export default function ClinicalEcosystem() {
  return (
    <section id="ecosystem" className="ecosystem-section">
      <div className="container">
        <div className="section-head-center">
          <div className="subhead-pill">
            <span className="gold-dot"></span>
            <span>THREE PILLARS OF CARE</span>
          </div>
          <h2 className="section-title-large heading-playfair">
            A Connected Ecosystem <br />
            <span className="highlight-text-royal">Built For Modern Medicine.</span>
          </h2>
          <p className="section-desc-center">
            DocMotez aligns patient needs, clinical physician workflows, and healthcare
            institutional management into one cohesive technological infrastructure.
          </p>
        </div>

        <div className="ecosystem-grid">
          {pillars.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                className={`ecosystem-card ${item.primary ? 'ecosystem-card-featured' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
              >
                {item.primary && <div className="featured-top-banner">Clinical Choice</div>}

                <div className="eco-card-header">
                  <div className="eco-icon-wrapper">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="eco-title">{item.title}</h3>
                    <p className="eco-tagline">{item.tagline}</p>
                  </div>
                </div>

                <p className="eco-desc">{item.desc}</p>

                <div className="eco-checklist">
                  {item.points.map((pt) => (
                    <div key={pt} className="eco-check-item">
                      <Check size={16} className="eco-check-icon" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="eco-action-wrapper">
                  <a
                    href={item.buttonLink}
                    target={item.buttonLink.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className={`btn-gold-shine ${
                      item.primary ? 'btn-gold-accent' : 'btn-primary-blue'
                    } eco-btn`}
                  >
                    <span>{item.buttonText}</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
