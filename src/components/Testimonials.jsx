'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ananya Krishnan',
    role: 'Patient',
    location: 'Chennai, Tamil Nadu',
    text: 'DocMotez made it incredibly easy to find the right cardiologist near me. I booked an appointment in minutes and the entire experience was seamless — from consultation to digital prescription. Truly a positive step for healthcare in India.',
    avatar: 'AK',
    rating: 5,
    color: '#277CB9',
  },
  {
    name: 'Dr. Vikram Singh',
    role: 'Cardiologist',
    location: 'Mumbai, Maharashtra',
    text: 'As a practising doctor, DocMotez has completely streamlined my practice management. The scheduling system is intuitive, patient records are well-organised, and the teleconsultation feature lets me serve patients I could never reach before.',
    avatar: 'VS',
    rating: 5,
    color: '#172C3B',
  },
  {
    name: 'Meera Patel',
    role: 'Patient',
    location: 'Ahmedabad, Gujarat',
    text: 'The video consultation feature is a game-changer! I could consult with my specialist from home when I was unwell. The digital prescriptions are super convenient and the entire ecosystem feels secure and trustworthy.',
    avatar: 'MP',
    rating: 5,
    color: '#277CB9',
  },
  {
    name: 'Dr. Fatima Hassan',
    role: 'Dermatologist',
    location: 'Hyderabad, Telangana',
    text: 'DocMotez has helped me reach many more patients who need specialised dermatological care. The platform is well-designed, the EHR integration is smooth, and the support team has been incredibly responsive every step of the way.',
    avatar: 'FH',
    rating: 5,
    color: '#172C3B',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Patient',
    location: 'Bengaluru, Karnataka',
    text: 'I appreciate how secure my health data feels on DocMotez. HIPAA-compliant records and encrypted consultations give me genuine peace of mind. Booking appointments is effortless and I always feel like a priority.',
    avatar: 'RK',
    rating: 5,
    color: '#277CB9',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'General Physician',
    location: 'Kochi, Kerala',
    text: 'Managing my clinic through DocMotez has saved me hours every week. The appointment management, patient queue, and digital prescription tools are all in one place — making my practice far more efficient and my patients far happier.',
    avatar: 'PN',
    rating: 5,
    color: '#172C3B',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = testimonials.length

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((p) => (p + 1) % total), 4500)
    return () => clearInterval(t)
  }, [paused, total])

  const prev = () => setActive((p) => (p - 1 + total) % total)
  const next = () => setActive((p) => (p + 1) % total)

  const getVisible = () => {
    return [
      testimonials[(active) % total],
      testimonials[(active + 1) % total],
      testimonials[(active + 2) % total],
    ]
  }

  const visible = getVisible()

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="testimonials-title heading-playfair">
            What Our <span className="text-gold">Clients Say</span>
          </h2>
          <p className="testimonials-desc">
            We highly value the thoughts and experiences of our clients. Your feedback is instrumental
            in helping us continuously enhance our services to better meet your needs. We invite you to
            share your insights on our healthcare services — the positive aspects that have brought you
            satisfaction, or suggestions where we can further improve. Our mission is to create
            meaningful and positive experiences for our clients within a{' '}
            <strong>Secure Medical Ecosystem</strong>.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          className="testimonials-cards-row"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                key={`${active}-${i}`}
                className={`testi-card${i === 1 ? ' testi-card-center' : ''}`}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: i === 1 ? 1.03 : 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <Quote size={28} className="testi-quote-icon" style={{ color: t.color }} />
                <div className="testi-stars">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} size={15} fill="#EBA71E" color="#EBA71E" />
                  ))}
                </div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div
                    className="testi-avatar"
                    style={{ background: t.color }}
                  >
                    {t.avatar}
                  </div>
                  <div className="testi-author-info">
                    <strong className="testi-name">{t.name}</strong>
                    <span className="testi-role">{t.role}</span>
                    <span className="testi-location">{t.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="testi-controls">
          <button className="testi-arrow" onClick={prev} aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <div className="testi-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testi-dot${i === active ? ' testi-dot-active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button className="testi-arrow" onClick={next} aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
