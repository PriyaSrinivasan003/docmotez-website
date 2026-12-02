import ServicesPage from '../../page-components/ServicesPage'

export const metadata = {
  title: 'Healthcare Services | Teleconsultation, E-Prescriptions & More',
  description:
    'Explore DocMotez\'s 12 integrated healthcare services — teleconsultation, in-person appointments, e-prescriptions, patient billing, pharmacy management, and more. HIPAA-compliant and ABDM-aligned.',
  keywords: [
    'teleconsultation India', 'online doctor appointment', 'e-prescription app',
    'patient management system', 'pharmacy management software', 'video doctor consultation',
    'digital health services India', 'DocMotez services',
  ],
  alternates: { canonical: 'https://docmotez.com/services' },
  openGraph: {
    title: 'DocMotez Services | 12 Integrated Digital Health Modules',
    description:
      'From AI-powered appointment booking and teleconsultation to pharmacy management and EHR — explore all 12 DocMotez healthcare services.',
    url: 'https://docmotez.com/services',
  },
}

const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'DocMotez Healthcare Services',
  description: 'Integrated digital health services offered by DocMotez',
  url: 'https://docmotez.com/services',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Tele Consultation', description: 'HIPAA-compliant HD video consultations with verified specialists.' },
    { '@type': 'ListItem', position: 2, name: 'In-Person Consultation', description: 'Smart in-clinic appointment booking with zero-queue triage.' },
    { '@type': 'ListItem', position: 3, name: 'Appointment & Consultation Management', description: 'AI-powered scheduling, reminders, and calendar management.' },
    { '@type': 'ListItem', position: 4, name: 'E-Prescriptions', description: 'Tamper-proof digital prescriptions sent instantly to patient and pharmacy.' },
    { '@type': 'ListItem', position: 5, name: 'Patient Billing', description: 'Transparent, itemised billing with insurance claim support.' },
    { '@type': 'ListItem', position: 6, name: 'Pharmacy Management', description: 'Integrated pharmacy module for dispensing and inventory.' },
    { '@type': 'ListItem', position: 7, name: 'Electronic Health Records (EHR)', description: 'Interoperable, ABDM-compliant patient health records.' },
    { '@type': 'ListItem', position: 8, name: 'Doctor Management', description: 'Clinical schedule, fee, and queue management for physicians.' },
    { '@type': 'ListItem', position: 9, name: 'Patient Management', description: 'Complete patient registration, history, and engagement tools.' },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesPage />
    </>
  )
}
