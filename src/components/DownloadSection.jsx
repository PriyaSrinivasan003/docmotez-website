import { motion } from 'framer-motion'
import { FaGooglePlay } from 'react-icons/fa'
import { Smartphone, Check, ShieldCheck, HeartPulse } from 'lucide-react'

export default function DownloadSection() {
  return (
    <section id="download" className="download-section">
      <div className="container">
        <div className="download-card-navy">
          <div className="download-grid">
            {/* Left Column: Direct Official Links */}
            <div className="download-content-col">
              <div className="subhead-pill-white">
                <span className="gold-dot"></span>
                <span>OFFICIAL GOOGLE PLAYSTORE RELEASES</span>
              </div>

              <h2 className="download-title heading-playfair">
                Download DOC MOTEZ <br />
                <span className="text-gold">Your Health In Your Hands.</span>
              </h2>

              <p className="download-body-text">
                Experience the next standard of digital healthcare on your Android device.
                Whether you are a patient seeking rapid clinical care or a doctor managing your hospital
                roster, install our verified applications directly from Google Play.
              </p>

              {/* Download Buttons Dual Pack */}
              <div className="download-buttons-cluster">
                <a
                  href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine btn-store-badge"
                >
                  <div className="store-play-icon">
                    <FaGooglePlay size={26} color="#EBA71E" />
                  </div>
                  <div className="store-btn-labels">
                    <span className="store-sup">GET IT ON GOOGLE PLAY</span>
                    <strong className="store-main">DocMötez Patient App</strong>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shine btn-store-badge btn-store-badge-gold"
                >
                  <div className="store-play-icon">
                    <FaGooglePlay size={26} color="#277CB9" />
                  </div>
                  <div className="store-btn-labels">
                    <span className="store-sup">GET IT ON GOOGLE PLAY</span>
                    <strong className="store-main">DocMötez Doctor App</strong>
                  </div>
                </a>
              </div>

              {/* Badges list */}
              <div className="download-feature-checks">
                <div className="feature-check-item">
                  <Check size={16} className="text-gold" />
                  <span>Free Patient Registration</span>
                </div>
                <div className="feature-check-item">
                  <Check size={16} className="text-gold" />
                  <span>Verified Medical Licensing Portal</span>
                </div>
                <div className="feature-check-item">
                  <Check size={16} className="text-gold" />
                  <span>Fast Video Telehealth Consults</span>
                </div>
              </div>
            </div>

            {/* Right Column: Sleek Clinical Phone Frame */}
            <div className="download-visual-col">
              <div className="phone-mockup-clinical">
                <div className="phone-screen-inner">
                  <div className="phone-top-status">
                    <img src="/logo.png" alt="DOC MOTEZ" className="phone-logo-header" />
                  </div>

                  <div className="phone-doctor-hero-card">
                    <div className="phone-doc-head">
                      <div className="pulse-circle"></div>
                      <span>Telemedicine Online</span>
                    </div>
                    <h4>Dr. Alexander Vance</h4>
                    <p>Cardiology Consultation Active</p>
                    <div className="phone-vitals-pill">
                      <HeartPulse size={14} className="text-royal" />
                      <span>Syncing Vitals: 72 BPM Normal</span>
                    </div>
                  </div>

                  <div className="phone-features-stack">
                    <div className="phone-feature-tile">
                      <div className="phone-tile-dot gold"></div>
                      <span>Instant Calendar Slot Booking</span>
                    </div>
                    <div className="phone-feature-tile">
                      <div className="phone-tile-dot blue"></div>
                      <span>Encrypted Lab Diagnostic Scans</span>
                    </div>
                    <div className="phone-feature-tile">
                      <div className="phone-tile-dot green"></div>
                      <span>Digital Pharmacy E-Prescriptions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
