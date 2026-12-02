import TermsPage from '../../page-components/TermsPage'

export const metadata = {
  title: 'Terms & Conditions | DocMotez Platform Usage Policy',
  description:
    'Read DocMotez\'s Terms & Conditions — the rules governing use of our digital health platform, teleconsultation services, e-prescriptions, and patient data handling.',
  keywords: [
    'DocMotez terms conditions', 'healthcare platform terms', 'teleconsultation terms of use',
    'digital health platform policy',
  ],
  alternates: { canonical: 'https://docmotez.com/terms' },
  robots: { index: true, follow: false },
  openGraph: {
    title: 'Terms & Conditions | DocMotez',
    description: 'Platform usage terms for DocMotez digital health services.',
    url: 'https://docmotez.com/terms',
  },
}

export default function Page() {
  return <TermsPage />
}
