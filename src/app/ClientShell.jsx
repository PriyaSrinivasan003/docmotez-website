'use client'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'

export default function ClientShell({ children }) {
  return (
    <div className="docmotez-app-root">
      <Header />
      <main className="main-content-layout">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
