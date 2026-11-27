import { Link } from 'react-router-dom'
import { FaInstagram, FaYoutube, FaFacebook, FaLinkedin, FaGooglePlay } from 'react-icons/fa'
import { ShieldCheck, Mail, ArrowUpRight, PhoneCall, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Main Footer 4-Column Grid */}
        <div className="footer-main-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-link" aria-label="DocMötez Home">
              <div className="footer-logo-badge">
                <img
                  src="/logo.png"
                  alt="DocMötez - Your Trusted Clinical Partner"
                  className="footer-brand-logo"
                />
              </div>
            </Link>

            <p className="footer-brand-mission">
              <strong>DOC MOTEZ</strong> unifies verified medical specialists, modern clinics,
              and patients into a synchronized clinical healthcare ecosystem.
            </p>

            <div className="footer-social-row">
              <a
                href="https://www.instagram.com/docmotez?cnvx=MWV3YTltdXhrazdwYw=="
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="DocMötez on Instagram"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://youtube.com/@docmotez-n5b?si=n6K6ykwA6BNQZLVi"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="DocMötez on YouTube"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://www.facebook.com/docmotez"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="DocMötez on Facebook"
              >
                <FaFacebook size={18} />
              </a>

              <a
                href="https://www.linkedin.com/company/docmotez"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="DocMötez on LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Navigation</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/about">ABOUT US</Link></li>
              <li><Link to="/services">SERVICES (12 Modules)</Link></li>
              <li><Link to="/why-choose-us">WHY CHOOSE US</Link></li>
              <li><Link to="/blog">BLOG & RESEARCH</Link></li>
              <li><Link to="/contact">CONTACT US</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Applications */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Mobile Applications</h4>
            <div className="footer-apps-stack">
              <a
                href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-app-card"
              >
                <FaGooglePlay className="text-gold flex-shrink-0" size={18} />
                <div className="footer-app-card-text">
                  <span className="app-sub">ANDROID GOOGLE PLAY</span>
                  <span className="app-name">DocMötez Patient App</span>
                </div>
                <ArrowUpRight size={14} className="app-arrow" />
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-app-card footer-app-card-gold"
              >
                <FaGooglePlay className="text-royal flex-shrink-0" size={18} />
                <div className="footer-app-card-text">
                  <span className="app-sub">CLINICIAN CONSOLE</span>
                  <span className="app-name">DocMötez Doctor App</span>
                </div>
                <ArrowUpRight size={14} className="app-arrow" />
              </a>
            </div>

            <div className="footer-security-pill">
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
            &copy; {currentYear} DOC MOTEZ. All Rights Reserved.
          </div>
          <div className="footer-legal-links">
            <Link to="/about">Clinical Governance</Link>
            <span className="dot-sep">•</span>
            <Link to="/why-choose-us">Security & Compliance</Link>
            <span className="dot-sep">•</span>
            <Link to="/contact">Emergency Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
