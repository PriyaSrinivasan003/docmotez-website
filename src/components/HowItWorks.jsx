'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    step: '01',
    title: 'Download the App',
    description: 'Get DocMotez from the Play Store — available for both doctors and patients.',
    emoji: '📱',
    color: '#2B7CB3',
  },
  {
    step: '02',
    title: 'Create Your Profile',
    description: 'Set up your health profile with essential details for personalized care.',
    emoji: '👤',
    color: '#E8A838',
  },
  {
    step: '03',
    title: 'Find Your Doctor',
    description: 'Browse verified doctors by specialty, location, rating, and availability.',
    emoji: '🔍',
    color: '#38B2AC',
  },
  {
    step: '04',
    title: 'Book & Consult',
    description: 'Schedule appointments instantly and consult in-person or via video call.',
    emoji: '✅',
    color: '#8B5CF6',
  },
]

const HowItWorks = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">How It Works</span>
          <h2 className="section-title">
            Get Started in{' '}
            <span className="text-gradient">4 Simple Steps</span>
          </h2>
          <p className="section-subtitle">
            From download to consultation, DocMotez makes the entire process
            seamless and intuitive.
          </p>
        </motion.div>

        <div ref={ref} className="how-it-works__timeline">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              className="how-it-works__step"
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="how-it-works__step-number" style={{ background: s.color }}>
                {s.step}
              </div>
              <div className="how-it-works__step-content">
                <div className="how-it-works__step-emoji">{s.emoji}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="how-it-works__connector" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
