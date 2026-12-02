import BlogPage from '../../page-components/BlogPage'

export const metadata = {
  title: 'DocMotez Blog | Healthcare Insights & Clinical Research',
  description:
    'Read the latest healthcare insights, clinical research, telemedicine trends, and digital health news from DocMotez — India\'s trusted medical technology platform.',
  keywords: [
    'healthcare blog India', 'telemedicine insights', 'digital health news',
    'clinical research India', 'DocMotez blog', 'doctor patient technology',
    'ABDM healthcare updates', 'medical technology India',
  ],
  alternates: { canonical: 'https://docmotez.com/blog' },
  openGraph: {
    title: 'DocMotez Blog | Healthcare Insights & Clinical Research',
    description:
      'Latest articles on telemedicine, AI in healthcare, clinical technology, and patient care from the DocMotez medical team.',
    url: 'https://docmotez.com/blog',
  },
}

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'DocMotez Healthcare Blog',
  url: 'https://docmotez.com/blog',
  description:
    'Clinical insights, telemedicine research, and digital health news from DocMotez.',
  publisher: {
    '@type': 'Organization',
    name: 'DocMotez',
    logo: { '@type': 'ImageObject', url: 'https://docmotez.com/logo.png' },
  },
  inLanguage: 'en-IN',
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogPage />
    </>
  )
}
