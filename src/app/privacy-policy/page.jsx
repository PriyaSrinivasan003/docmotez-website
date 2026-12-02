import PrivacyPolicyPage from '../../page-components/PrivacyPolicyPage'

export const metadata = {
  title: 'Privacy Policy | DocMotez Data Protection & GDPR Compliance',
  description:
    'Read DocMotez\'s Privacy Policy — how we collect, use, and protect your personal and health data in compliance with GDPR, HIPAA, and India\'s Digital Personal Data Protection Act.',
  keywords: [
    'DocMotez privacy policy', 'healthcare data privacy India', 'GDPR healthcare',
    'HIPAA data policy', 'health data protection', 'DPDP Act India',
  ],
  alternates: { canonical: 'https://docmotez.com/privacy-policy' },
  robots: { index: true, follow: false },
  openGraph: {
    title: 'Privacy Policy | DocMotez',
    description:
      'DocMotez is committed to protecting your personal and health data under GDPR, HIPAA, and India\'s DPDP Act.',
    url: 'https://docmotez.com/privacy-policy',
  },
}

export default function Page() {
  return <PrivacyPolicyPage />
}
