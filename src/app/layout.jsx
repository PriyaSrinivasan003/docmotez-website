import '../index.css'
import '../App.css'
import ClientShell from './ClientShell'

export const metadata = {
  title: 'DocMotez | Your Trusted Clinical Partner',
  description: "DocMotez is India's leading digital healthcare platform — connecting verified doctors, patients, hospitals, and pharmacies through AI-powered teleconsultation and appointment management.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/logo.png" />
        <meta name="theme-color" content="#277CB9" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="DocMotez | Your Trusted Clinical Partner" />
        <meta property="og:description" content="DocMotez is India's leading digital healthcare platform — connecting verified doctors, patients, hospitals, and pharmacies." />
        <meta property="og:image" content="https://docmotez-website.vercel.app/og-image.svg" />
        <meta property="og:site_name" content="DocMotez" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://docmotez-website.vercel.app/og-image.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}
