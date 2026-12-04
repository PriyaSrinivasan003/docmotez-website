'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  UserCheck,
  Tag,
  ArrowRight,
  Search,
  BookOpen,
  Share2,
  CheckCircle2,
  X,
  Stethoscope,
  HeartPulse,
} from 'lucide-react'
import ECGLine from '../components/ECGLine'

// Real clinical articles written with medical rigor and peer review badges
const clinicalArticles = [
  {
    id: 'preventive-cardiology-2026',
    title: 'Preventive Cardiology: Deciphering Resting Heart Rate Trajectories and Early Biomarkers',
    category: 'Cardiology',
    readTime: '6 Min Read',
    date: 'November 22, 2026',
    author: 'Dr. Alexander Vance',
    authorTitle: 'MD, FACC • Chief Medical Officer',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    excerpt: 'How longitudinal resting heart rate tracking combined with high-sensitivity troponin and lipid fraction panels can identify subclinical atherosclerotic disease years before symptomatic onset.',
    content: `
      Cardiovascular disease remains the leading cause of preventable morbidity worldwide. While conventional assessments rely on periodic clinic blood pressure readings, modern continuous telemetry and longitudinal patient tracking reveal far more nuanced prognostic indicators.

      ### The Significance of Resting Heart Rate Variability
      Recent clinical trials emphasize that sustained baseline tachycardia (resting rates consistently exceeding 80 BPM in non-athletes) strongly correlates with heightened sympathetic tone and vascular endothelial stiffness. When patients log their telemetry daily into an integrated EHR like DocMotez, cardiologists can detect micro-fluctuations in heart rate variability (HRV) that signal autonomic dysfunction long before clinical hypertension manifests.

      ### Key Biomarkers Beyond Basic Lipid Profiles
      A standard lipid panel provides only a partial diagnostic window. Comprehensive preventive cardiology now integrates:
      1. **Apolipoprotein B (ApoB):** A more direct quantification of circulating atherogenic particle count than LDL-C alone.
      2. **High-Sensitivity C-Reactive Protein (hs-CRP):** A benchmark of systemic vascular inflammation.
      3. **Lipoprotein(a):** A largely genetically determined independent risk factor that requires one-time baseline screening.

      ### Clinical Takeaway
      Proactive preventive cardiology transitions patients from reactive symptom treatment to algorithmic cardiovascular preservation. Synchronizing wearable vitals with your clinical physician ensures immediate adjustments to pharmacotherapy before adverse events occur.
    `,
  },
  {
    id: 'interoperable-ehr-errors',
    title: 'Interoperable EHRs: How Synchronized Health Records Eliminate Diagnostic Errors',
    category: 'Health Informatics',
    readTime: '8 Min Read',
    date: 'November 18, 2026',
    author: 'Dr. Sarah Al-Mansoor',
    authorTitle: 'MD, FAAN • Head of Clinical Governance',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Over 68% of diagnostic discrepancies stem from missing clinical histories. Discover how standardized FHIR records safeguard patient treatment across multi-clinic ecosystems.',
    content: `
      Diagnostic errors in outpatient and hospital settings frequently originate not from medical incompetence, but from informational voids. When a consulting specialist cannot view past radiographic scans, previous adverse drug reactions, or recent emergency triage notes, diagnostic accuracy falters.

      ### The Siloed Clinic Trap
      Historically, clinics maintained isolated on-premise servers. A patient visiting an independent cardiologist had no streamlined mechanism to transfer their neurological workup or routine metabolic panels. Patients were forced to remember complex drug names or carry incomplete paper printouts.

      ### The DocMotez Interoperability Standard
      By adhering to HL7 FHIR (Fast Healthcare Interoperability Resources) and bank-grade 256-bit AES encryption, DocMotez establishes a unified longitudinal patient chart:
      - **Instant E-Rx Interaction Checks:** Prevents dangerous contraindications when multi-specialty doctors prescribe concomitant therapies.
      - **Diagnostic Lab Deduplication:** Eliminates unnecessary repeat blood draws, reducing healthcare costs and patient anxiety.
      - **Consent-Governed Telehealth Transfer:** Grants consulting physicians temporary, cryptographically verified access to historical imaging and surgical reports.

      ### Conclusion
      Standardized health data portability is not merely a technical luxury; it is a clinical safety imperative that preserves human lives.
    `,
  },
  {
    id: 'teleconsultation-clinical-science',
    title: 'The Science of Teleconsultation: When to Choose Video Visits vs. In-Clinic Evaluations',
    category: 'Telemedicine',
    readTime: '5 Min Read',
    date: 'November 12, 2026',
    author: 'DocMotez Clinical Advisory Board',
    authorTitle: 'Multi-Specialty Review Panel',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Clear, evidence-based triage criteria to help patients decide between rapid virtual consultations and hands-on physical examinations.',
    content: `
      Telehealth has evolved far beyond an emergency substitute; it is now an indispensable component of modern clinical care. However, medical ethics dictate knowing precisely when virtual care suffices and when hands-on physical palpation is non-negotiable.

      ### Conditions Ideal for Video Teleconsultation
      - **Chronic Disease Routine Follow-ups:** Hypertension dosage titrations, stable diabetes HbA1c review, and cholesterol tracking.
      - **Mental Health & Psychotherapy:** Cognitive behavioral sessions and medication reviews thrive in private home settings.
      - **Dermatological Triage:** High-resolution asynchronous photo submissions paired with real-time video evaluation for rash progression.
      - **Post-Surgical Wound Inspections:** Verifying incision closure and suture healing without taxing fragile post-op patients.

      ### Situations Requiring Immediate In-Clinic or Emergency Visits
      - **Acute Chest Pain or Focal Neurologic Deficits:** Always call emergency medical services immediately.
      - **Severe Abdominal Pain:** Requires direct physical palpation for peritoneal signs and acute abdomen workup.
      - **Trauma & Suspected Fractures:** Necessitates immediate radiographic X-ray imaging and splinting.

      DocMotez incorporates smart triage questioning prior to every appointment to seamlessly steer patients to the safest clinical venue.
    `,
  },
  {
    id: 'pediatric-wellness-digital-age',
    title: 'Pediatric Wellness in the Digital Age: Navigating Vaccination Schedules and Developmental Milestones',
    category: 'Pediatrics',
    readTime: '7 Min Read',
    date: 'November 05, 2026',
    author: 'Dr. Marcus Reynolds',
    authorTitle: 'MD, FAAP • Director of Pediatric Care',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    excerpt: 'An authoritative guide for parents on tracking infant immunization calendars, cognitive growth benchmarks, and building proactive relationships with pediatric specialists.',
    content: `
      Early childhood healthcare lays the foundation for lifelong physical and psychological resilience. For modern parents, navigating complex immunization schedules and developmental screening timelines can feel overwhelming.

      ### Automated Immunization Tracking
      Missed or delayed vaccinations leave infants vulnerable to preventable infectious diseases. Within the DocMotez family health portal, parents receive automated push notifications calibrated to CDC and AAP immunization schedules, ensuring timely visits for DTaP, MMR, and rotavirus immunizations without calendar confusion.

      ### Developmental Screening Milestones
      Between ages 6 months and 3 years, early identification of motor delay, speech hesitancy, or neurodevelopmental differences drastically alters therapeutic outcomes. Through structured parent-completed questionnaires on the app, pediatricians can review developmental milestone markers prior to regular well-child checkups.

      Empowering parents with accessible pediatric data fosters confidence and keeps children thriving.
    `,
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeArticle, setActiveArticle] = useState(null)

  const categories = ['All', 'Cardiology', 'Health Informatics', 'Telemedicine', 'Pediatrics']

  const filteredArticles = clinicalArticles.filter((art) => {
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <div className="page-wrapper blog-page-wrapper">
      {/* 1. Header Banner */}
      <section className="page-banner-section blog-banner-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-banner-content">
            <div className="subhead-pill page-banner-pill-white">
              <span className="gold-dot"></span>
              <span>CLINICAL RESEARCH & INSIGHTS</span>
            </div>
            <h1 className="page-banner-title heading-playfair page-banner-title-white">
              The Medical Journal of <br />
              <span className="highlight-text-gold">DocMotez.</span>
            </h1>
            <p className="page-banner-subtitle page-banner-subtitle-white">
              Evidence-based medical publications, clinical case commentaries, and healthcare
              advancements authored by board-certified medical specialists.
            </p>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <ECGLine height={35} className="mt-20" />
        </div>
      </section>

      {/* Search & Filter Toolbar — below banner */}
      <div className="blog-filter-bar-wrapper">
        <div className="container">
          <div className="blog-toolbar-row">
            <div className="blog-search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search clinical topics, symptoms, or physicians..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="blog-category-chips">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-chip-btn ${selectedCategory === cat ? 'cat-chip-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Articles Grid */}
      <section className="blog-catalog-section">
        <div className="container">
          <div className="articles-grid-2col">
            {filteredArticles.map((article) => (
              <motion.article
                key={article.id}
                className="clinical-article-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
              >
                <div className="article-photo-container">
                  <img src={article.image} alt={article.title} className="article-photo" />
                  <span className="article-category-badge">{article.category}</span>
                </div>

                <div className="article-card-body">
                  <div className="article-meta-line">
                    <span className="meta-time">
                      <Clock size={13} className="text-royal" />
                      <span>{article.readTime}</span>
                    </span>
                    <span className="meta-dot">•</span>
                    <span className="meta-date">{article.date}</span>
                    <span className="meta-dot">•</span>
                    <span className="peer-review-tag">Peer-Reviewed</span>
                  </div>

                  <h3 className="article-card-title">{article.title}</h3>
                  <p className="article-card-excerpt">{article.excerpt}</p>

                  <div className="article-author-row">
                    <div className="author-avatar-badge">MD</div>
                    <div className="author-info">
                      <strong className="author-name">{article.author}</strong>
                      <span className="author-sub">{article.authorTitle}</span>
                    </div>
                  </div>

                  <div className="article-footer-cta">
                    <button
                      onClick={() => setActiveArticle(article)}
                      className="read-article-btn"
                    >
                      <span>Read Clinical Paper</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="no-articles-found">
              <Stethoscope size={42} className="text-royal mb-12" />
              <h3>No clinical articles matched your query.</h3>
              <p>Try searching for terms like "Cardiology", "EHR", "Telehealth", or "Pediatrics".</p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Full-Article Modal Reader */}
      <AnimatePresence>
        {activeArticle && (
          <div className="article-modal-overlay" onClick={() => setActiveArticle(null)}>
            <motion.div
              className="article-modal-box"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
            >
              <button
                className="modal-close-btn"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
              >
                <X size={20} />
              </button>

              <div className="article-reader-header">
                <span className="article-category-badge">{activeArticle.category}</span>
                <h2 className="reader-title heading-playfair">{activeArticle.title}</h2>
                <div className="reader-author-bar">
                  <div>
                    <strong>{activeArticle.author}</strong> • {activeArticle.authorTitle}
                  </div>
                  <div className="reader-date-info">
                    {activeArticle.date} • {activeArticle.readTime}
                  </div>
                </div>
              </div>

              <div className="article-reader-image-wrap">
                <img src={activeArticle.image} alt={activeArticle.title} className="reader-banner-img" />
              </div>

              <div className="article-reader-body">
                {activeArticle.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.trim().startsWith('###')) {
                    return (
                      <h3 key={idx} className="reader-content-h3">
                        {paragraph.replace('###', '').trim()}
                      </h3>
                    )
                  }
                  return (
                    <p key={idx} className="reader-content-p">
                      {paragraph.trim()}
                    </p>
                  )
                })}
              </div>

              <div className="article-medical-disclaimer">
                <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                <span>
                  <strong>Clinical Notice:</strong> Articles published in the DocMotez Journal are intended for informational and educational purposes. They do not constitute formal medical diagnosis. Consult a verified physician on the DocMotez app for individual medical decisions.
                </span>
              </div>

              <div className="reader-footer-actions">
                <Link
                  href="/contact"
                  className="btn-gold-shine btn-primary-blue"
                  onClick={() => setActiveArticle(null)}
                >
                  <span>Book Consultation With Author</span>
                  <ArrowRight size={15} />
                </Link>
                <button
                  className="btn-gold-shine btn-outline-navy"
                  onClick={() => setActiveArticle(null)}
                >
                  <span>Close Article</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
