import AboutPage from '../../page-components/AboutPage'

export const metadata = {
  title: 'About DocMotez | Our Mission, Vision & Clinical Team',
  description:
    'Learn about DocMotez — our mission to bridge healthcare gaps in India, our vision for a connected clinical ecosystem, and our commitment to HIPAA, GDPR, and ABDM compliance.',
  keywords: [
    'about DocMotez', 'DocMotez mission vision', 'digital health India company',
    'healthcare technology India', 'clinical management platform',
  ],
  alternates: { canonical: 'https://docmotez.com/about' },
  openGraph: {
    title: 'About DocMotez | Mission, Vision & Clinical Team',
    description:
      'DocMotez was founded to bridge the gap between patients, doctors, pharmacies, and hospitals across India through a seamless digital health ecosystem.',
    url: 'https://docmotez.com/about',
  },
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About DocMotez',
  url: 'https://docmotez.com/about',
  description:
    'DocMotez is committed to developing innovative tools that bridge communication gaps between healthcare providers, pharmacists, and patients in India.',
  mainEntity: {
    '@type': 'MedicalOrganization',
    name: 'DocMotez',
    foundingDate: '2022',
    foundingLocation: { '@type': 'Place', name: 'Namakkal, Tamil Nadu, India' },
    mission:
      'To revolutionize healthcare communication, creating a seamlessly connected ecosystem that enhances patient care and outcomes.',
    numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50, maxValue: 200 },
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutPage />
    </>
  )
}
