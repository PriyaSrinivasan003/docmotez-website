'use client'
import { FaGooglePlay, FaApple } from 'react-icons/fa'
import { Check } from 'lucide-react'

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
                <span>AVAILABLE ON GOOGLE PLAY & APP STORE</span>
              </div>

              <h2 className="download-title heading-playfair">
                Download DocMotez <br />
                <span className="text-gold">Your Health In Your Hands.</span>
              </h2>

              <p className="download-body-text">
                Experience the next standard of digital healthcare on Android and iOS.
                Whether you are a patient seeking rapid clinical care or a doctor managing your hospital
                roster, install our verified applications from Google Play or the Apple App Store.
              </p>

              {/* Doctor App */}
              <div className="download-app-group">
                <p className="download-app-label">DocMotez Doctor App</p>
                <div className="download-buttons-cluster">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shine btn-store-badge btn-store-badge-gold"
                  >
                    <div className="store-play-icon">
                      <FaGooglePlay size={24} color="#277CB9" />
                    </div>
                    <div className="store-btn-labels">
                      <span className="store-sup">GET IT ON</span>
                      <strong className="store-main">Google Play</strong>
                    </div>
                  </a>

                  <a
                    href="https://apps.apple.com/in/app/docmotez-doctor/id6738863082"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shine btn-store-badge btn-store-badge-gold"
                  >
                    <div className="store-play-icon">
                      <FaApple size={26} color="#277CB9" />
                    </div>
                    <div className="store-btn-labels">
                      <span className="store-sup">DOWNLOAD ON THE</span>
                      <strong className="store-main">App Store</strong>
                    </div>
                  </a>
                </div>
              </div>

              {/* Patient App */}
              <div className="download-app-group">
                <p className="download-app-label">DocMotez Patient App</p>
                <div className="download-buttons-cluster">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shine btn-store-badge"
                  >
                    <div className="store-play-icon">
                      <FaGooglePlay size={24} color="#EBA71E" />
                    </div>
                    <div className="store-btn-labels">
                      <span className="store-sup">GET IT ON</span>
                      <strong className="store-main">Google Play</strong>
                    </div>
                  </a>

                  <a
                    href="https://apps.apple.com/in/app/docmotez-patient/id6737776631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shine btn-store-badge"
                  >
                    <div className="store-play-icon">
                      <FaApple size={26} color="#EBA71E" />
                    </div>
                    <div className="store-btn-labels">
                      <span className="store-sup">DOWNLOAD ON THE</span>
                      <strong className="store-main">App Store</strong>
                    </div>
                  </a>
                </div>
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

            {/* Right Column: App Screenshot */}
            <div className="download-visual-col">
              <div className="download-app-screenshot-wrap">
                <img
                  src="/download-app-mockup.png"
                  alt="DocMotez App"
                  className="download-app-screenshot"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
