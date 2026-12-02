import WhyChooseUsPage from '../../page-components/WhyChooseUsPage'

export const metadata = {
  title: 'Why Choose DocMotez | Verified Doctors & HIPAA-Compliant Platform',
  description:
    'Discover why 50,000+ patients and 500+ doctors trust DocMotez — board-verified specialists, zero hidden fees, 99.8% clinical accuracy, real-time EHR, and HIPAA/ABDM compliance.',
  keywords: [
    'why choose DocMotez', 'best healthcare app India', 'verified doctors India',
    'HIPAA compliant teleconsultation', 'ABDM compliant health app',
    'trusted digital health platform India', 'doctor appointment India',
  ],
  alternates: { canonical: 'https://docmotez.com/why-choose-us' },
  openGraph: {
    title: 'Why Choose DocMotez | 50,000+ Patients Trust Us',
    description:
      'Board-verified specialists, 99.8% clinical accuracy, zero hidden fees, and full HIPAA + ABDM compliance. See why DocMotez leads India\'s digital health space.',
    url: 'https://docmotez.com/why-choose-us',
  },
}

const whySchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why should I choose DocMotez over other healthcare apps?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'DocMotez provides direct access to board-certified, credentialed specialists — not anonymous assistants. All consultations are HIPAA-compliant, EHR records are ABDM-aligned, and there are zero hidden fees. Our clinical accuracy index is 99.8%.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are DocMotez doctors verified?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every physician on DocMotez undergoes multi-tier primary source verification including medical council registration checks, active board certifications, and hospital privilege verification before being listed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does DocMotez protect my health data?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'DocMotez uses 256-bit AES encryption at rest and TLS 1.3 in transit for all patient records. The platform is HIPAA-compliant, GDPR-aligned, and follows ABDM guidelines for data privacy.',
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(whySchema) }}
      />
      <WhyChooseUsPage />
    </>
  )
}
