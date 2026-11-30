'use client'
import ECGLine from '../components/ECGLine'

export default function TermsPage() {
  return (
    <div className="page-wrapper legal-page-wrapper">
      <section className="page-banner-section legal-banner">
        <div className="container">
          <div className="page-banner-content">
            <h1 className="page-banner-title heading-playfair">
              Terms &amp; <span className="highlight-text-royal">Conditions</span>
            </h1>
            <p className="page-banner-subtitle">DocMotez &rsaquo; Terms and Conditions</p>
          </div>
        </div>
        <ECGLine height={35} className="mt-20" />
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-content-box">

            <div className="legal-section">
              <h2>Acceptance of Terms</h2>
              <p>
                By accessing and using the DocMotez healthcare app, you agree to be bound by these
                terms and conditions. If you do not agree with any part of these terms, you may not use the app.
              </p>
            </div>

            <div className="legal-section">
              <h2>Use of the App</h2>
              <p>
                You must be of legal age and have the legal capacity to use the app. The app is intended
                for personal, non-commercial use only.
              </p>
            </div>

            <div className="legal-section">
              <h2>Medical Disclaimer</h2>
              <p>
                The information provided on the app is for informational purposes only and is not a
                substitute for professional medical advice, diagnosis, or treatment. Consult with a
                qualified healthcare professional for medical concerns.
              </p>
            </div>

            <div className="legal-section">
              <h2>Privacy Policy</h2>
              <p>
                DocMotez respects your privacy. Our Privacy Policy outlines how we collect, use, and
                disclose personal information. By using the app, you consent to the practices described
                in the Privacy Policy.
              </p>
            </div>

            <div className="legal-section">
              <h2>User Accounts</h2>
              <p>
                To access certain features of the app, you may be required to create a user account.
                You are responsible for maintaining the confidentiality of your account information and
                agree to notify us of any unauthorized use.
              </p>
            </div>

            <div className="legal-section">
              <h2>Prohibited Activities</h2>
              <p>
                You agree not to engage in any activities that may disrupt or interfere with the proper
                functioning of the app or violate any laws.
              </p>
            </div>

            <div className="legal-section">
              <h2>Termination</h2>
              <p>
                DocMotez reserves the right to terminate or suspend your access to the app at any time,
                without notice, for any reason.
              </p>
            </div>

            <div className="legal-section">
              <h2>Modifications to Terms</h2>
              <p>
                We may update these terms from time to time. It is your responsibility to review the terms
                periodically. Continued use of the app after any changes indicates acceptance of the
                modified terms.
              </p>
            </div>

            <div className="legal-section">
              <h2>Limitation of Liability</h2>
              <p>
                DocMotez and its affiliates shall not be liable for any indirect, incidental, special, or
                consequential damages arising out of or in connection with your use of the app.
              </p>
            </div>

            <div className="legal-section">
              <h2>Governing Law</h2>
              <p>
                These terms are governed by and construed in accordance with the laws of Indian jurisdiction.
              </p>
            </div>

            <div className="legal-contact-note">
              <strong>Questions?</strong> Contact us at{' '}
              <a href="mailto:info@docmotez.com">info@docmotez.com</a> or call{' '}
              <a href="tel:+919962515246">+91 9962515246</a>.
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
