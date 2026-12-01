'use client'
import { motion } from 'framer-motion'
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Activity,
  Star,
  Users,
  Lock,
} from 'lucide-react'
import { FaGooglePlay } from 'react-icons/fa'
import ECGLine from './ECGLine'

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Background Soft Ice Blue Mesh */}
      <div className="hero-bg-accent hero-bg-accent-1"></div>
      <div className="hero-bg-accent hero-bg-accent-2"></div>

      <div className="container hero-grid">
        {/* Left Column: Clinical Copy */}
        <motion.div
          className="hero-text-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Clinical Badge */}
          <motion.div
            className="clinical-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ShieldCheck size={18} className="badge-shield-icon" />
            <span>Official Clinical Partner Platform</span>
            <span className="badge-gold-highlight">v2.4 Live</span>
          </motion.div>

          <h1 className="hero-heading heading-playfair">
            Precision Healthcare, <br />
            <span className="hero-heading-gradient">Elevated Care.</span>
          </h1>

          <p className="hero-subtitle">
            <strong>DocMotez</strong> bridges the gap between top board-certified doctors,
            modern clinical institutions, and patients. Experience synchronized electronic
            health records, instant appointments, and teleconsultations designed around clinical accuracy.
          </p>

          {/* Action Buttons with Gold Shine */}
          <div className="hero-actions-group">
            <a
              href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shine btn-primary-blue hero-btn"
            >
              <FaGooglePlay size={18} />
              <div className="btn-multiline">
                <span className="btn-small-label">PATIENT APPLICATION</span>
                <span className="btn-main-label">Download on Play Store</span>
              </div>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shine btn-gold-accent hero-btn"
            >
              <FaGooglePlay size={18} />
              <div className="btn-multiline">
                <span className="btn-small-label">DOCTOR CLINICAL APP</span>
                <span className="btn-main-label">Clinical Provider Portal</span>
              </div>
            </a>
          </div>

          {/* Clinical Trust Metrics Bar */}
          <div className="hero-trust-bar">
            <div className="trust-item">
              <CheckCircle2 size={16} className="text-gold" />
              <span>Verified MD Specialists</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <Lock size={16} className="text-royal" />
              <span>HIPAA & EHR Compliant</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <Activity size={16} className="text-gold" />
              <span>Real-Time Vitals Sync</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating Doctor Imagery + Telemetry Badges */}
        <motion.div
          className="hero-visual-column"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="doctor-image-wrapper">
            {/* Subtle Gold Aura Glow */}
            <div className="doctor-aura-glow"></div>

            {/* High Resolution Professional Doctor Photography */}
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=960&auto=format&fit=crop"
              alt="Professional Clinical Specialist - DocMotez"
              className="doctor-main-photo"
            />

            {/* Telemetry Floating Card 1: Patient Vital Monitoring */}
            <motion.div
              className="floating-card floating-card-top-left"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            >
              <div className="telemetry-header">
                <span className="live-indicator"></span>
                <span className="telemetry-title">Cardiac Telemetry</span>
              </div>
              <div className="telemetry-body">
                <div className="telemetry-val">72 <span>BPM</span></div>
                <div className="telemetry-status">Rhythm Normal (Sinus)</div>
              </div>
              <div className="mini-ecg">
                <ECGLine height={24} />
              </div>
            </motion.div>

            {/* Telemetry Floating Card 2: Doctor Credential Badge */}
            <motion.div
              className="floating-card floating-card-bottom-right"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="doc-credential-row">
                <div className="doc-avatar-badge">MD</div>
                <div>
                  <h4 className="doc-credential-name">Dr. Alexander Vance</h4>
                  <p className="doc-credential-spec">Chief Cardiologist • 15+ Yrs</p>
                </div>
              </div>
              <div className="doc-credential-meta">
                <div className="rating-pill">
                  <Star size={13} fill="#EBA71E" color="#EBA71E" />
                  <span>4.9 / 5.0 (420+ Reviews)</span>
                </div>
                <span className="slot-badge">Available Today</span>
              </div>
            </motion.div>

            {/* Floating Quick Action: Book Appointment */}
            <motion.div
              className="floating-card floating-card-bottom-left"
              animate={{ x: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <Calendar size={18} className="text-royal" />
              <div>
                <span className="f-label">Next Slot</span>
                <strong>10:30 AM (In-Clinic / Video)</strong>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Gold Animated ECG Line divider */}
      <div className="hero-ecg-divider">
        <div className="ecg-label">
          <span className="gold-dot"></span>
          <span>LIVE CLINICAL TELEMETRY STREAM</span>
        </div>
        <ECGLine height={50} />
      </div>
    </section>
  )
}
