'use client'
import Link from 'next/link'
import { FaInstagram, FaYoutube, FaFacebook, FaLinkedin, FaGooglePlay, FaApple } from 'react-icons/fa'
import { ShieldCheck, Mail, PhoneCall, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Main Footer 4-Column Grid */}
        <div className="footer-main-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-brand-col">
            <Link href="/" className="footer-logo-link" aria-label="DocMotez Home">
              <div className="footer-logo-badge">
                <img
                  src="/logo.png"
                  alt="DocMotez - Your Trusted Clinical Partner"
                  className="footer-brand-logo"
                />
              </div>
            </Link>

            <p className="footer-brand-mission">
              <strong>DocMotez</strong> is India's leading digital healthcare and clinical management platform, providing integrated solutions for teleconsultation, AI-powered appointment scheduling, e-prescriptions, pharmacy management, and patient billing. Built for doctors, patients, hospitals, and healthcare facilities across India.
            </p>

            <div className="footer-social-row">
              <a href="https://www.instagram.com/docmotez?cnvx=MWV3YTltdXhrazdwYw==" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="DocMotez on Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="https://youtube.com/@docmotez-n5b?si=n6K6ykwA6BNQZLVi" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="DocMotez on YouTube">
                <FaYoutube size={18} />
              </a>
              <a href="https://www.facebook.com/docmotez" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="DocMotez on Facebook">
                <FaFacebook size={18} />
              </a>
              <a href="https://www.linkedin.com/company/docmotez" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="DocMotez on LinkedIn">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Navigation</h4>
            <ul className="footer-nav-list">
              <li><Link href="/">HOME</Link></li>
              <li><Link href="/about">ABOUT US</Link></li>
              <li><Link href="/services">SERVICES (12 Modules)</Link></li>
              <li><Link href="/why-choose-us">WHY CHOOSE US</Link></li>
              <li><Link href="/blog">BLOG & RESEARCH</Link></li>
              <li><Link href="/contact">CONTACT US</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Applications — Doctor first, then Patient */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Mobile Applications</h4>

            <p className="footer-app-group-label">Doctor App</p>
            <div className="footer-badge-buttons">
              <a href="https://play.google.com/store/apps/details?id=com.docmotez.doctor" target="_blank" rel="noopener noreferrer" className="footer-store-badge">
                <FaGooglePlay size={22} />
                <div className="footer-store-badge-text">
                  <span className="footer-store-sup">GET IT ON</span>
                  <strong className="footer-store-main">Google Play</strong>
                </div>
              </a>
              <a href="https://apps.apple.com/in/app/docmotez-doctor/id6738863082" target="_blank" rel="noopener noreferrer" className="footer-store-badge">
                <FaApple size={24} />
                <div className="footer-store-badge-text">
                  <span className="footer-store-sup">DOWNLOAD ON THE</span>
                  <strong className="footer-store-main">App Store</strong>
                </div>
              </a>
            </div>

            <p className="footer-app-group-label" style={{ marginTop: '14px' }}>Patient App</p>
            <div className="footer-badge-buttons">
              <a href="https://play.google.com/store/apps/details?id=com.docmotez.patient" target="_blank" rel="noopener noreferrer" className="footer-store-badge">
                <FaGooglePlay size={22} />
                <div className="footer-store-badge-text">
                  <span className="footer-store-sup">GET IT ON</span>
                  <strong className="footer-store-main">Google Play</strong>
                </div>
              </a>
              <a href="https://apps.apple.com/in/app/docmotez-patient/id6737776631" target="_blank" rel="noopener noreferrer" className="footer-store-badge">
                <FaApple size={24} />
                <div className="footer-store-badge-text">
                  <span className="footer-store-sup">DOWNLOAD ON THE</span>
                  <strong className="footer-store-main">App Store</strong>
                </div>
              </a>
            </div>

            <div className="footer-security-pill" style={{ marginTop: '16px' }}>
              <ShieldCheck size={16} className="text-gold flex-shrink-0" />
              <span>HIPAA Compliant & 256-Bit Encrypted Architecture</span>
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="footer-links-col footer-contact-col">
            <h4 className="footer-col-title">Contact & Office</h4>

            <div className="footer-contact-item">
              <PhoneCall size={16} className="text-gold flex-shrink-0" />
              <div className="contact-item-phones">
                <a href="tel:+919962515246">+91 9962515246</a>
                <span className="phone-sep">/</span>
                <a href="tel:+919884715245">+91 9884715245</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Mail size={16} className="text-gold flex-shrink-0" />
              <a href="mailto:info@docmotez.com" className="contact-item-email">
                info@docmotez.com
              </a>
            </div>

            <div className="footer-contact-item">
              <MapPin size={16} className="text-gold flex-shrink-0" />
              <address className="contact-item-address">
                3rd Floor, Kendy Plaza,<br />
                Rasipuram, Namakkal.
              </address>
            </div>

            <div className="footer-tagline-quote">
              "Your Trusted Clinical Partner"
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="footer-bottom-bar">
          <div className="copyright-text">
            &copy; {currentYear} DocMotez. All Rights Reserved.
          </div>
          <div className="footer-legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span className="dot-sep">•</span>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <span className="dot-sep">•</span>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
