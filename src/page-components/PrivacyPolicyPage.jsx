'use client'
import { useState } from 'react'
import ECGLine from '../components/ECGLine'
import { ShieldCheck, Database, Trash2, Eye, FileText, ChevronRight, Mail } from 'lucide-react'

const sections = [
  { id: 'definitions', num: '01', icon: FileText, title: 'Definitions & Interpretation' },
  { id: 'about',       num: '02', icon: ShieldCheck, title: 'Information About Us' },
  { id: 'data',        num: '03', icon: Database,    title: 'What Data Do We Collect?' },
  { id: 'retention',  num: '04', icon: Eye,          title: 'Data Retention' },
  { id: 'deletion',   num: '05', icon: Trash2,       title: 'Data Deletion' },
]

export default function PrivacyPolicyPage() {
  const [active, setActive] = useState('definitions')

  return (
    <div className="page-wrapper legal-page-wrapper">

      {/* Banner */}
      <section className="legal-hero-banner">
        <div className="container legal-hero-inner">
          <div className="legal-hero-badge">
            <ShieldCheck size={16} />
            <span>Legal Document</span>
          </div>
          <h1 className="legal-hero-title heading-playfair">
            Privacy &amp; Cookie <span className="legal-title-gold">Policy</span>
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

              {/* Contact card */}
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
              <ShieldCheck size={22} className="legal-intro-icon" />
              <p>
                DocMotez understands that your privacy is important to you and that you care about how your
                information is used and shared online. We respect and value the privacy of everyone who visits
                Our Site and will only collect and use information in ways that are useful to you and in a manner
                consistent with your rights and Our obligations under the law. The full ownership is owned by Yaa Creations.
              </p>
            </div>

            <div id="definitions" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">01</div>
                <div>
                  <h2 className="legal-article-title">Definitions &amp; Interpretation</h2>
                  <p className="legal-article-sub">Key terms used throughout this policy</p>
                </div>
              </div>
              <p className="legal-p">In this Policy the following terms shall have the following meanings:</p>
              <ul className="legal-list">
                <li><strong>"Account"</strong> — an account required to access and/or use certain areas and features of Our Site.</li>
                <li><strong>"Cookie"</strong> — a small text file placed on your computer or device by Our Site when you visit certain parts of Our Site and/or when you use certain features of Our Site.</li>
                <li><strong>"Our Site"</strong> — this website, www.docmotez.com.</li>
                <li><strong>"India Law"</strong> — the relevant parts of the Privacy and Electronic Communications (EC Directive) Regulations 2003 as amended in 2004, 2011 and 2015.</li>
                <li><strong>"We/Us/Our"</strong> — DocMotez, a company registered under the Indian Companies Act, 1956 with Registered Office at No 3rd Floor, Kendy Plaza, V. Nagar, Rasipuram, Namakkal 637408, Tamil Nadu, India.</li>
              </ul>
            </div>

            <div id="about" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">02</div>
                <div>
                  <h2 className="legal-article-title">Information About Us</h2>
                  <p className="legal-article-sub">Company registration and regulatory details</p>
                </div>
              </div>
              <p className="legal-p">
                Our site, www.docmotez.com, is owned and operated by DocMotez, a company registered
                under the Indian Companies Act, 1956 with Corporate Identity Number
                U85100TZ2010PTC016108 having its Registered Office at 3rd Floor, Kendy Plaza, V.Nagar,
                Rasipuram, Namakkal 637408, Tamil Nadu, India. Our GSTIN Number is 33AAMPE0565G2ZZ.
                We are regulated by Indian Companies Act, 1956.
              </p>
            </div>

            <div id="data" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">03</div>
                <div>
                  <h2 className="legal-article-title">What Data Do We Collect?</h2>
                  <p className="legal-article-sub">Personal and automatically collected information</p>
                </div>
              </div>
              <p className="legal-p">
                Some data will be collected automatically by Our Site; other data will only be collected if you
                voluntarily submit it and consent to us using it.
              </p>

              <div className="legal-data-grid">
                <div className="legal-data-card legal-data-blue">
                  <h3>From Patients</h3>
                  <p className="legal-data-ask">What personal data do we ask for?</p>
                  <ol className="legal-ol">
                    <li>Name, Email and Contact Information</li>
                    <li>Medical History</li>
                    <li>Vital Records</li>
                  </ol>
                  <p className="legal-withdraw"><strong>Can you withdraw your permission?</strong> Yes — at any time by telling us at docmotez.com.</p>
                </div>

                <div className="legal-data-card legal-data-gold">
                  <h3>From Medical Doctors</h3>
                  <p className="legal-data-ask">What personal data do we ask for?</p>
                  <ol className="legal-ol">
                    <li>Personal profile</li>
                    <li>Professional profile</li>
                    <li>Educational qualification details</li>
                    <li>Practice Details</li>
                  </ol>
                  <p className="legal-withdraw"><strong>Can you withdraw your permission?</strong> Yes — at any time by telling us at docmotez.com.</p>
                </div>
              </div>

              <h3 className="legal-subhead">Automatically Collected Data</h3>
              <ul className="legal-list">
                <li>IP address</li>
                <li>Web browser type and version</li>
                <li>Operating system</li>
                <li>A list of URLs starting with a referring site, your activity on Our Site, and the site you exit to</li>
              </ul>
            </div>

            <div id="retention" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">04</div>
                <div>
                  <h2 className="legal-article-title">Data Retention</h2>
                  <p className="legal-article-sub">How long we keep your information</p>
                </div>
              </div>
              <p className="legal-p">
                We retain personal information as long as your account is active or as required by law.
                Anonymized or aggregated data may be retained indefinitely for analytics purposes.
              </p>
            </div>

            <div id="deletion" className="legal-article">
              <div className="legal-article-header">
                <div className="legal-article-num">05</div>
                <div>
                  <h2 className="legal-article-title">Data Deletion</h2>
                  <p className="legal-article-sub">Your right to remove your data</p>
                </div>
              </div>
              <p className="legal-p">
                Users can delete their account directly from the DocMotez App using the "Delete Account"
                option available in the app settings.
              </p>
            </div>

            <div className="legal-contact-banner">
              <Mail size={20} />
              <div>
                <strong>Have questions about this policy?</strong>
                <p>Reach out to us at <a href="mailto:info@docmotez.com">info@docmotez.com</a> and our team will respond within 2 business days.</p>
              </div>
            </div>

          </main>
        </div>
      </section>
    </div>
  )
}
