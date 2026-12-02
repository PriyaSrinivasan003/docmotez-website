import HomePage from '../page-components/HomePage'

export const metadata = {
  title: 'DocMotez | AI-Powered Digital Healthcare Platform India',
  description:
    "Connect with verified doctors, book appointments in seconds, and manage your health with DocMotez — India's most trusted AI-powered teleconsultation and digital health platform.",
  keywords: [
    'book doctor online India', 'teleconsultation app India', 'AI health appointments',
    'digital healthcare platform', 'DocMotez', 'online doctor consultation',
    'HIPAA compliant healthcare India', 'ABDM digital health',
  ],
  alternates: { canonical: 'https://docmotez.com' },
  openGraph: {
    title: 'DocMotez | AI-Powered Digital Healthcare Platform India',
    description:
      "India's most trusted digital health platform. Book verified doctors, teleconsultation, e-prescriptions, and AI appointments in one place.",
    url: 'https://docmotez.com',
    images: [{ url: '/og-image.svg', width: 1200, height: 630 }],
  },
}

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'DocMotez',
      url: 'https://docmotez.com',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://docmotez.com/services?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is DocMotez?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'DocMotez is India\'s leading digital healthcare platform that connects verified doctors, patients, hospitals, and pharmacies through AI-powered teleconsultation, appointment management, and electronic health records.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I book a doctor appointment on DocMotez?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Download the DocMotez patient app from Google Play, register your profile, search for a specialist by symptom or department, and book an in-clinic or video consultation in under 2 minutes.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is DocMotez HIPAA and ABDM compliant?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. DocMotez is fully HIPAA-compliant, GDPR-aligned, and ABDM (Ayushman Bharat Digital Mission) compliant, ensuring all health data is encrypted and handled with the highest standards.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which cities does DocMotez serve?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'DocMotez serves patients and healthcare providers across India, including Tamil Nadu, Maharashtra, Karnataka, Gujarat, Telangana, and Kerala, with teleconsultation available nationwide.',
          },
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HomePage />
    </>
  )
}
