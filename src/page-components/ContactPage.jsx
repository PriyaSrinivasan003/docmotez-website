'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  CheckCircle2,
  Send,
  HelpCircle,
  ChevronDown,
  Building2,
  Calendar,
  Smartphone,
} from 'lucide-react'
import { FaInstagram, FaYoutube, FaFacebook, FaLinkedin } from 'react-icons/fa'
import ECGLine from '../components/ECGLine'

const faqs = [
  {
    q: 'How does DocMotez verify physician licenses and credentials?',
    a: 'Every medical practitioner on DocMotez undergoes multi-tier primary source verification. Our clinical audit team checks medical council registrations, active board certifications, malpractice histories, and verified hospital clinical privileges before granting consulting access.',
  },
  {
    q: 'Is my personal health information (EHR) compliant with HIPAA?',
    a: 'Yes. All patient records, teleconsultation audio/video packets, diagnostic scans, and e-prescriptions are protected using 256-bit AES encryption at rest and TLS 1.3 in transit. DocMotez adheres strictly to HIPAA privacy regulations and never sells or monetizes patient health data.',
  },
  {
    q: 'Can I use DocMotez for both physical clinic visits and online video consultations?',
    a: 'Absolutely. DocMotez allows you to schedule appointments at brick-and-mortar hospital clinics or conduct secure HD video appointments from anywhere. In-clinic visits benefit from our smart triage queue, which notifies you exactly when to enter the doctor room.',
  },
  {
    q: 'How do digital e-prescriptions work with my local pharmacy?',
    a: 'Following your consultation, your doctor digitally signs an authentic e-prescription. You can forward it directly to partner pharmacies for home delivery or present the QR code/tamper-proof digital seal at any licensed dispensing pharmacy.',
  },
  {
    q: 'How can a hospital or clinic onboard onto the DocMotez enterprise platform?',
    a: 'Hospitals and clinic groups can submit an enterprise inquiry using the form on this page. Our healthcare integrations team assists with EHR data migration, staff role setup, doctor roster scheduling, and billing system connections.',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'General Patient Inquiries',
    preferredMode: 'In-Clinic Appointment',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage('')

    try {
      const isDev = process.env.NODE_ENV === 'development'
      const endpoint = isDev ? '/api/contact' : '/contact.php'

      let fetchOptions
      if (isDev) {
        fetchOptions = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      } else {
        const payload = new FormData()
        Object.entries(formData).forEach(([key, value]) => {
          payload.append(key, value)
        })
        fetchOptions = {
          method: 'POST',
          body: payload,
        }
      }

      const response = await fetch(endpoint, fetchOptions)

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send your inquiry. Please try again.')
      }

      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: 'General Patient Inquiries',
        preferredMode: 'In-Clinic Appointment',
        message: '',
      })
      setTimeout(() => {
        setSubmitted(false)
      }, 4500)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send your inquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  const toggleFaq = (idx) => {
    setExpandedFaq(expandedFaq === idx ? null : idx)
  }

  return (
    <div className="page-wrapper contact-page-wrapper">
      {/* 1. Header Banner */}
      <section className="page-banner-section contact-banner-section">
        {/* Background image with overlay */}
        <div className="contact-banner-bg" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-banner-content">
            <div className="subhead-pill contact-banner-pill">
              <span className="gold-dot"></span>
              <span>CLINICAL INQUIRIES & SUPPORT</span>
            </div>
            <h1 className="page-banner-title heading-playfair contact-banner-title">
              Connect With the <br />
              <span className="contact-banner-highlight">DocMotez Team.</span>
            </h1>
            <p className="page-banner-subtitle contact-banner-sub">
              Have questions regarding patient appointments, clinician onboarding, or institutional
              hospital integration? Our clinical coordination team is ready to assist.
            </p>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <ECGLine height={35} className="mt-20" />
        </div>
      </section>


      {/* 3. Contact Grid: Left Contact Info, Right Interactive Form */}
      <section className="contact-main-section">
        <div className="container">
          <div className="contact-two-column-grid">
            {/* Left: Contact Info & Clinics */}
            <div className="contact-info-col">
              <div className="subhead-pill">
                <span className="gold-dot"></span>
                <span>DIRECT CHANNELS</span>
              </div>
              <h2 className="section-title-large heading-playfair">
                Always Accessible to Patients & Clinicians.
              </h2>
              <p className="contact-info-body">
                Our support team includes registered medical coordinators who understand healthcare
                workflows and can rapidly route your request to the appropriate clinical department.
              </p>

              {/* Contact Channels */}
              <div className="contact-channels-list">
                <div className="channel-item">
                  <div className="channel-icon-box">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Clinical Patient Hotline</span>
                    <strong className="channel-val">
                      <a href="tel:+919884715245" style={{ color: 'inherit', textDecoration: 'none' }}>+91 9884715245</a>
                    </strong>
                    <span className="channel-sub">Available Mon - Sat, 8:00 AM - 9:00 PM IST</span>
                  </div>
                </div>

                <div className="channel-item">
                  <div className="channel-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Official Email Enquiries</span>
                    <strong className="channel-val">
                      <a href="mailto:info@docmotez.com" style={{ color: 'inherit', textDecoration: 'none' }}>info@docmotez.com</a>
                    </strong>
                    <span className="channel-sub">Patient, Doctor & Hospital Inquiries</span>
                  </div>
                </div>

                <div className="channel-item">
                  <div className="channel-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="channel-label">Clinical Headquarters & Office</span>
                    <strong className="channel-val">3rd Floor, Kendy Plaza</strong>
                    <span className="channel-sub">Rasipuram, Namakkal.</span>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="contact-map-embed">
                <iframe
                  title="DocMotez Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.30543565529!2d78.192638!3d11.4578657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babc3b57b3fa7b3%3A0x5a6774f609fbaac4!2sDocMotez!5e0!3m2!1sen!2sin!4v1795697491419!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  style={{ border: 0, borderRadius: '12px', display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              {/* Official Social Media Channels */}
              <div className="contact-socials-box">
                <h4 className="socials-title">Follow DocMotez Official Media</h4>
                <div className="social-links-row">
                  <a
                    href="https://www.instagram.com/docmotez?cnvx=MWV3YTltdXhrazdwYw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                  >
                    <FaInstagram size={18} />
                    <span>Instagram @docmotez</span>
                  </a>

                  <a
                    href="https://youtube.com/@docmotez-n5b?si=n6K6ykwA6BNQZLVi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                  >
                    <FaYoutube size={18} />
                    <span>YouTube @docmotez</span>
                  </a>

                  <a
                    href="https://www.facebook.com/docmotez"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                  >
                    <FaFacebook size={18} />
                    <span>Facebook @docmotez</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/docmotez"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                  >
                    <FaLinkedin size={18} />
                    <span>LinkedIn DocMotez</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right: Interactive Clinical Form */}
            <div className="contact-form-col">
              <div className="contact-form-card">
                <h3 className="form-head-title heading-playfair">Send a Clinical Message</h3>
                <p className="form-head-sub">
                  Fill in your details and a medical coordinator will respond within 2 business hours.
                </p>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="form-success-banner"
                  >
                    <CheckCircle2 size={22} className="text-green flex-shrink-0" />
                    <div>
                      <strong>Message Dispatched Successfully</strong>
                      <p>A confirmation has been sent to your email with clinical ticket reference #DM-9941.</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="clinical-form">
                  <div className="form-group-row">
                    <div className="form-field">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value.replace(/[0-9]/g, '') })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john.doe@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group-row">
                    <div className="form-field">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        inputMode="numeric"
                        maxLength={10}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Department / Purpose *</label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      >
                        <option value="General Patient Inquiries">General Patient Inquiries</option>
                        <option value="Appointment Booking Assistance">Appointment Booking Assistance</option>
                        <option value="Physician Onboarding & Credentialing">Physician Onboarding & Credentialing</option>
                        <option value="Hospital & Clinic Enterprise SaaS">Hospital & Clinic Enterprise SaaS</option>
                        <option value="Billing & Insurance Reimbursements">Billing & Insurance Reimbursements</option>
                        <option value="Technical App Support">Technical App Support</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label>Preferred Consultation Format</label>
                    <div className="radio-pills-group">
                      {['In-Clinic Appointment', 'Video Teleconsultation', 'Institutional Inquiry'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          className={`radio-pill ${formData.preferredMode === mode ? 'radio-pill-active' : ''}`}
                          onClick={() => setFormData({ ...formData, preferredMode: mode })}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-field">
                    <label>Message / Clinical Summary *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Please summarize your medical inquiry, preferred specialist specialty, or institutional clinic details..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {errorMessage && (
                    <div className="text-red-600 text-sm mb-3" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold-shine btn-primary-blue form-submit-btn"
                  >
                    <span>{submitting ? 'Sending...' : 'Submit Clinical Inquiry'}</span>
                    <Send size={16} />
                  </button>

                  <div className="form-privacy-note">
                    <ShieldAlert size={14} className="text-slate-400" />
                    <span>Protected under HIPAA patient confidentiality standards.</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Frequently Asked Questions (FAQ Accordion) */}
      <section className="contact-faq-section">
        <div className="container">
          <div className="section-head-center">
            <div className="subhead-pill">
              <span className="gold-dot"></span>
              <span>CLINICAL FAQS</span>
            </div>
            <h2 className="section-title-large heading-playfair">
              Frequently Asked Questions
            </h2>
            <p className="section-desc-center">
              Clear answers to the most common questions from patients and healthcare providers.
            </p>
          </div>

          <div className="faq-accordion-list">
            {faqs.map((faq, idx) => {
              const isOpen = expandedFaq === idx
              return (
                <div key={faq.q} className={`faq-item-card ${isOpen ? 'faq-item-open' : ''}`}>
                  <button className="faq-question-btn" onClick={() => toggleFaq(idx)}>
                    <span className="faq-q-text">{faq.q}</span>
                    <ChevronDown size={18} className={`faq-chevron ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="faq-answer-drawer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
