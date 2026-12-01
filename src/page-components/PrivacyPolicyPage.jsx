'use client'
import ECGLine from '../components/ECGLine'

export default function PrivacyPolicyPage() {
  return (
    <div className="page-wrapper legal-page-wrapper">
      <section className="page-banner-section legal-banner">
        <div className="container">
          <div className="page-banner-content">
            <h1 className="page-banner-title heading-playfair">
              Privacy &amp; Cookie <span className="highlight-text-royal">Policy</span>
            </h1>
            <p className="page-banner-subtitle">DocMotez &rsaquo; Privacy And Cookie Policy</p>
          </div>
        </div>
        <ECGLine height={35} className="mt-20" />
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-content-box">

            <p className="legal-intro">
              DocMotez understands that your privacy is important to you and that you care about how your
              information is used and shared online. We respect and value the privacy of everyone who visits
              Our Site and will only collect and use information in ways that are useful to you and in a manner
              consistent with your rights and Our obligations under the law. The full ownership is owned by Yaa Creations.
            </p>

            <div className="legal-section">
              <h2>Definitions and Interpretation</h2>
              <p>In this Policy the following terms shall have the following meanings:</p>
              <ul>
                <li><strong>"Account"</strong> means an account required to access and/or use certain areas and features of Our Site.</li>
                <li><strong>"Cookie"</strong> means a small text file placed on your computer or device by Our Site when you visit certain parts of Our Site and/or when you use certain features of Our Site.</li>
                <li><strong>"Our Site"</strong> means this website, www.docmotez.com.</li>
                <li><strong>"India Law"</strong> means the relevant parts of the Privacy and Electronic Communications (EC Directive) Regulations 2003 as amended in 2004, 2011 and 2015.</li>
                <li><strong>"We/Us/Our"</strong> means DocMotez, a company registered under the Indian Companies Act, 1956 with Registered Office at No 3rd Floor, Kendy Plaza, V. Nagar, Rasipuram, Namakkal 637408, Tamil Nadu, India.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>Information About Us</h2>
              <p>
                Our site, www.docmotez.com, is owned and operated by DocMotez, a company registered
                under the Indian Companies Act, 1956 with Corporate Identity Number
                U85100TZ2010PTC016108 having its Registered Office at 3rd Floor, Kendy Plaza, V.Nagar,
                Rasipuram, Namakkal 637408, Tamil Nadu, India. Our GSTIN Number is 33AAMPE0565G2ZZ.
                We are regulated by Indian Companies Act, 1956.
              </p>
            </div>

            <div className="legal-section">
              <h2>What Data Do We Collect?</h2>
              <p>
                Some data will be collected automatically by Our Site, other data will only be collected if you
                voluntarily submit it and consent to us using it. Depending upon your use of Our Site, We may
                collect some or all of the following data:
              </p>

              <h3>From "Patients"</h3>
              <p><strong>What personal data do we ask for?</strong></p>
              <ol>
                <li>Name, Email and Contact Information</li>
                <li>Medical History</li>
                <li>Vital Records</li>
              </ol>
              <p><strong>Can you withdraw your permission?</strong> Yes. At any time by telling us at docmotez.com.</p>

              <h3>From "Medical Doctors"</h3>
              <p><strong>What personal data do we ask for?</strong></p>
              <ol>
                <li>Personal profile</li>
                <li>Professional profile</li>
                <li>Educational qualification details</li>
                <li>Practice Details</li>
              </ol>
              <p><strong>Can you withdraw your permission?</strong> Yes. At any time by telling us at docmotez.com.</p>

              <h3>Automatically Collected Data</h3>
              <ul>
                <li>IP address</li>
                <li>Web browser type and version</li>
                <li>Operating system</li>
                <li>A list of URLs starting with a referring site, your activity on Our Site, and the site you exit to</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>Data Retention</h2>
              <p>
                We retain personal information as long as your account is active or required by law.
                Anonymized or aggregated data may be retained indefinitely for analytics.
              </p>
            </div>

            <div className="legal-section">
              <h2>Data Deletion</h2>
              <p>
                Users can delete their account directly from the DocMotez App using the "Delete Account"
                option available in the app settings.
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
