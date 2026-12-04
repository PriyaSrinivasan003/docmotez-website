'use client'
import { useState } from 'react'
import ECGLine from '../components/ECGLine'
import {
  FileText, UserCheck, Stethoscope, Lock, User, Ban,
  XCircle, RefreshCw, AlertTriangle, Scale, ChevronRight, Mail
} from 'lucide-react'

const sections = [
  { id: 'acceptance',   num: '01', icon: FileText,      title: 'Acceptance of Terms' },
  { id: 'use',          num: '02', icon: UserCheck,      title: 'Use of the App' },
  { id: 'medical',      num: '03', icon: Stethoscope,    title: 'Medical Disclaimer' },
  { id: 'privacy',      num: '04', icon: Lock,           title: 'Privacy Policy' },
  { id: 'accounts',     num: '05', icon: User,           title: 'User Accounts' },
  { id: 'prohibited',   num: '06', icon: Ban,            title: 'Prohibited Activities' },
  { id: 'termination',  num: '07', icon: XCircle,        title: 'Termination' },
  { id: 'modifications',num: '08', icon: RefreshCw,      title: 'Modifications to Terms' },
  { id: 'liability',    num: '09', icon: AlertTriangle,  title: 'Limitation of Liability' },
  { id: 'governing',    num: '10', icon: Scale,          title: 'Governing Law' },
]

export default function TermsPage() {
  const [active, setActive] = useState('acceptance')

  return (
    <div className="page-wrapper legal-page-wrapper">

      {/* Banner */}
      <section className="legal-hero-banner">
        <div className="container legal-hero-inner">
          <div className="legal-hero-badge">
            <FileText size={16} />
            <span>Legal Document</span>
          </div>
          <h1 className="legal-hero-title heading-playfair">
            Terms &amp; <span className="legal-title-gold">Conditions</span>
          </h1>
          <p className="legal-hero-sub">DocMotez · Last updated: January 2025</p>
        </div>
        <div style={{ position: 'relative', zIndex: 2 }}><ECGLine height={38} /></div>
      </section>

      {/* Content */}
      <section className="legal-body-section">
        <div className="container legal-layout">

          {/* Sidebar TOC */}
          <aside className="legal-sidebar">
            <div className="legal-sidebar-card">
              <p className="legal-sidebar-label">Contents</p>
              <nav className="legal-toc">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`legal-toc-item ${active === s.id ? 'legal-toc-active' : ''}`}
                    onClick={() => setActive(s.id)}
                  >
                    <span className="legal-toc-num">{s.num}</span>
                    <span>{s.title}</span>
                    <ChevronRight size={14} className="legal-toc-arrow" />
                  </a>
                ))}
              </nav>

              <div className="legal-sidebar-contact">
                <Mail size={18} className="legal-sidebar-contact-icon" />
                <div>
                  <p className="legal-sidebar-contact-label">Questions?</p>
                  <a href="mailto:info@docmotez.com" className="legal-sidebar-contact-email">info@docmotez.com</a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="legal-main">

            <div className="legal-intro-box">
              <FileText size={22} className="legal-intro-icon" />
              <p>
                Please read these Terms and Conditions carefully before using the DocMotez healthcare
                application. By accessing or using our services, you agree to be legally bound by these terms.
                These terms govern your use of the DocMotez platform and all associated services.
              </p>
            </div>

            <div id="acceptance" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">01</div>
                <div>
                  <h2 className="legal-article-title">Acceptance of Terms</h2>
                  <p className="legal-article-sub">Agreement to be bound by these conditions</p>
                </div>
              </div>
              <p className="legal-p">
                By accessing and using the DocMotez healthcare app, you agree to be bound by these
                terms and conditions. If you do not agree with any part of these terms, you may not use the app.
              </p>
            </div>

            <div id="use" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">02</div>
                <div>
                  <h2 className="legal-article-title">Use of the App</h2>
                  <p className="legal-article-sub">Eligibility and permitted usage</p>
                </div>
              </div>
              <p className="legal-p">
                You must be of legal age and have the legal capacity to use the app. The app is intended
                for personal, non-commercial use only.
              </p>
            </div>

            <div id="medical" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">03</div>
                <div>
                  <h2 className="legal-article-title">Medical Disclaimer</h2>
                  <p className="legal-article-sub">Important limitations on medical information</p>
                </div>
              </div>
              <div className="legal-warning-box">
                <Stethoscope size={20} className="legal-warning-icon" />
                <p>
                  The information provided on the app is for informational purposes only and is not a
                  substitute for professional medical advice, diagnosis, or treatment. Always consult with a
                  qualified healthcare professional for medical concerns.
                </p>
              </div>
            </div>

            <div id="privacy" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">04</div>
                <div>
                  <h2 className="legal-article-title">Privacy Policy</h2>
                  <p className="legal-article-sub">How we handle your personal data</p>
                </div>
              </div>
              <p className="legal-p">
                DocMotez respects your privacy. Our Privacy Policy outlines how we collect, use, and
                disclose personal information. By using the app, you consent to the practices described
                in the Privacy Policy.
              </p>
            </div>

            <div id="accounts" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">05</div>
                <div>
                  <h2 className="legal-article-title">User Accounts</h2>
                  <p className="legal-article-sub">Account creation and your responsibilities</p>
                </div>
              </div>
              <p className="legal-p">
                To access certain features of the app, you may be required to create a user account.
                You are responsible for maintaining the confidentiality of your account information and
                agree to notify us of any unauthorized use.
              </p>
            </div>

            <div id="prohibited" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">06</div>
                <div>
                  <h2 className="legal-article-title">Prohibited Activities</h2>
                  <p className="legal-article-sub">Activities that are not permitted</p>
                </div>
              </div>
              <p className="legal-p">
                You agree not to engage in any activities that may disrupt or interfere with the proper
                functioning of the app or violate any applicable laws or regulations.
              </p>
            </div>

            <div id="termination" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">07</div>
                <div>
                  <h2 className="legal-article-title">Termination</h2>
                  <p className="legal-article-sub">When and how access may be revoked</p>
                </div>
              </div>
              <p className="legal-p">
                DocMotez reserves the right to terminate or suspend your access to the app at any time,
                without notice, for any reason, including violation of these Terms and Conditions.
              </p>
            </div>

            <div id="modifications" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">08</div>
                <div>
                  <h2 className="legal-article-title">Modifications to Terms</h2>
                  <p className="legal-article-sub">How we update this agreement</p>
                </div>
              </div>
              <p className="legal-p">
                We may update these terms from time to time. It is your responsibility to review the terms
                periodically. Continued use of the app after any changes indicates acceptance of the
                modified terms.
              </p>
            </div>

            <div id="liability" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">09</div>
                <div>
                  <h2 className="legal-article-title">Limitation of Liability</h2>
                  <p className="legal-article-sub">Scope of our legal responsibility</p>
                </div>
              </div>
              <p className="legal-p">
                DocMotez and its affiliates shall not be liable for any indirect, incidental, special, or
                consequential damages arising out of or in connection with your use of the app.
              </p>
            </div>

            <div id="governing" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">10</div>
                <div>
                  <h2 className="legal-article-title">Governing Law</h2>
                  <p className="legal-article-sub">Jurisdiction and applicable law</p>
                </div>
              </div>
              <p className="legal-p">
                These terms are governed by and construed in accordance with the laws of the Indian
                jurisdiction. Any disputes arising under these terms shall be subject to the exclusive
                jurisdiction of the courts located in Tamil Nadu, India.
              </p>
            </div>

            <div className="legal-contact-banner">
              <Mail size={20} />
              <div>
                <strong>Have questions about these terms?</strong>
                <p>Reach out to us at <a href="mailto:info@docmotez.com">info@docmotez.com</a> and our team will respond within 2 business days.</p>
              </div>
            </div>

          </main>
        </div>
      </section>
    </div>
  )
}
