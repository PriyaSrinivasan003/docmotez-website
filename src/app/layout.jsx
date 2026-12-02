import '../index.css'
import '../App.css'
import ClientShell from './ClientShell'

const BASE_URL = 'https://docmotez.com'

export const metadata = {
  metadataBase: BASE_URL,
  title: {
    default: 'DocMotez | Your Trusted Clinical Partner',
    template: '%s | DocMotez',
  },
  description:
    "DocMotez is India's leading digital healthcare platform connecting verified doctors, patients, hospitals, and pharmacies through AI-powered teleconsultation, appointment management, and electronic health records.",
  keywords: [
    'DocMotez', 'digital healthcare India', 'teleconsultation', 'doctor appointment app',
    'e-prescription India', 'ABDM compliant', 'HIPAA healthcare', 'patient management system',
    'online doctor consultation', 'healthcare platform India', 'electronic health records',
    'pharmacy management', 'clinical management app', 'AI healthcare',
  ],
  authors: [{ name: 'DocMotez', url: BASE_URL }],
  creator: 'DocMotez',
  publisher: 'DocMotez',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'DocMotez',
    title: 'DocMotez | Your Trusted Clinical Partner',
    description:
      "India's most trusted digital health platform — verified doctors, AI appointments, e-prescriptions, and HIPAA-compliant teleconsultation.",
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'DocMotez — Digital Healthcare Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DocMotez | Your Trusted Clinical Partner',
    description: "India's most trusted digital health platform — verified doctors, AI appointments, teleconsultation.",
    images: ['/og-image.svg'],
    creator: '@docmotez',
  },
  alternates: { canonical: BASE_URL },
  verification: {
    google: 'docmotez-google-site-verification',
  },
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalOrganization',
  name: 'DocMotez',
  alternateName: 'DocMotez Healthcare',
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  image: `${BASE_URL}/og-image.svg`,
  description:
    "DocMotez is India's leading integrated digital health platform connecting patients, doctors, hospitals, and pharmacies.",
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
  sameAs: [
    'https://www.facebook.com/docmotez',
    'https://www.instagram.com/docmotez',
    'https://www.linkedin.com/company/docmotez',
    'https://youtube.com/@docmotez-n5b',
  ],
  hasCredential: ['HIPAA Compliant', 'GDPR Compliant', 'ABDM Aligned'],
  areaServed: { '@type': 'Country', name: 'India' },
  medicalSpecialty: [
    'Cardiology', 'Dermatology', 'General Practice',
    'Teleconsultation', 'Pharmacy', 'Diagnostics',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/logo.png" />
        <meta name="theme-color" content="#277CB9" />
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Namakkal, Tamil Nadu, India" />
        <meta name="geo.position" content="11.2189;78.1674" />
        <meta name="ICBM" content="11.2189, 78.1674" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}
