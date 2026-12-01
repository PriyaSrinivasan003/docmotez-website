'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Ananya Krishnan',
    role: 'Patient',
    text: 'DocMotez made it so easy to find a great cardiologist near me. I booked an appointment in minutes and the entire experience was seamless. Highly recommend!',
    avatar: '👩',
    rating: 5,
  },
  {
    name: 'Dr. Vikram Singh',
    role: 'Cardiologist',
    text: 'As a doctor, DocMotez has streamlined my practice management tremendously. The scheduling system is intuitive and patients love the easy booking process.',
    avatar: '👨‍⚕️',
    rating: 5,
  },
  {
    name: 'Meera Patel',
    role: 'Patient',
    text: 'The video consultation feature is a game-changer! I could consult with my doctor from home when I was unwell. The digital prescriptions are super convenient too.',
    avatar: '👩‍💼',
    rating: 5,
  },
  {
    name: 'Dr. Fatima Hassan',
    role: 'Dermatologist',
    text: 'DocMotez has helped me reach more patients who need dermatological care. The platform is well-designed and the support team is incredibly responsive.',
    avatar: '👩‍⚕️',
    rating: 5,
  },
]

const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((p) => (p + 1) % testimonials.length)
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)

  const t = testimonials[current]

  return (
    <section className="testimonials">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            What People Are{' '}
            <span className="text-gradient">Saying</span>
          </h2>
        </motion.div>

        <div className="testimonials__carousel">
          <button className="testimonials__nav testimonials__nav--prev" onClick={prev} aria-label="Previous">
            <FiChevronLeft size={24} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonial-card"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              <div className="testimonial-card__stars">
                {'⭐'.repeat(t.rating)}
              </div>
              <p className="testimonial-card__text">"{t.text}"</p>
              <div className="testimonial-card__author">
                <span className="testimonial-card__avatar">{t.avatar}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button className="testimonials__nav testimonials__nav--next" onClick={next} aria-label="Next">
            <FiChevronRight size={24} />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
