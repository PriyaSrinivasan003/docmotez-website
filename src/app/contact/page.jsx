import ContactPage from '../../page-components/ContactPage'

export const metadata = {
  title: 'Contact DocMotez | Book Consultation or Partner With Us',
  description:
    'Get in touch with DocMotez — book a consultation, inquire about hospital onboarding, or reach our clinical support team at (+91) 9962515246 or info@docmotez.com.',
  keywords: [
    'contact DocMotez', 'DocMotez phone number', 'DocMotez email',
    'hospital onboarding DocMotez', 'book consultation', 'healthcare support India',
  ],
  alternates: { canonical: 'https://docmotez.com/contact' },
  openGraph: {
    title: 'Contact DocMotez | Clinical Support & Partnerships',
    description:
      'Reach DocMotez at (+91) 9962515246 or info@docmotez.com. Located at 3rd Floor, Kendy Plaza, Rasipuram, Namakkal, Tamil Nadu.',
    url: 'https://docmotez.com/contact',
  },
}

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact DocMotez',
  url: 'https://docmotez.com/contact',
  mainEntity: {
    '@type': 'MedicalOrganization',
    name: 'DocMotez',
    telephone: ['+91-9962515246', '+91-9884715245'],
    email: 'info@docmotez.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Kendy Plaza, Rasipuram',
      addressLocality: 'Namakkal',
      addressRegion: 'Tamil Nadu',
      postalCode: '637401',
      addressCountry: 'IN',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactPage />
    </>
  )
}
