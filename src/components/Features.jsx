'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  FiCalendar,
  FiVideo,
  FiFileText,
  FiShield,
  FiClock,
  FiUsers,
} from 'react-icons/fi'

const features = [
  {
    icon: <FiCalendar />,
    title: 'Easy Appointment Booking',
    description: 'Schedule visits with your preferred doctors in just a few taps. No more waiting in long queues.',
    color: '#2B7CB3',
    bg: '#E8F4FD',
  },
  {
    icon: <FiVideo />,
    title: 'Video Consultations',
    description: 'Connect with doctors through secure HD video calls from the comfort of your home.',
    color: '#E8A838',
    bg: '#FFF8EC',
  },
  {
    icon: <FiFileText />,
    title: 'Digital Health Records',
    description: 'All your prescriptions, reports, and medical history organized in one secure place.',
    color: '#38B2AC',
    bg: '#E6FFFA',
  },
  {
    icon: <FiShield />,
    title: 'Secure & Private',
    description: 'Your health data is protected with enterprise-grade encryption and strict privacy controls.',
    color: '#8B5CF6',
    bg: '#EDE9FE',
  },
  {
    icon: <FiClock />,
    title: 'Smart Reminders',
    description: 'Never miss an appointment or medication with intelligent, timely reminders.',
    color: '#EC4899',
    bg: '#FCE7F3',
  },
  {
    icon: <FiUsers />,
    title: 'Family Profiles',
    description: 'Manage health profiles for your entire family under one account effortlessly.',
    color: '#F59E0B',
    bg: '#FEF3C7',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const Features = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="features" className="features">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Features</span>
          <h2 className="section-title">
            Everything You Need for{' '}
            <span className="text-gradient">Better Healthcare</span>
          </h2>
          <p className="section-subtitle">
            DocMotez brings together powerful features designed to make healthcare
            accessible, efficient, and personal for everyone.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="features__grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                transition: { duration: 0.3 },
              }}
            >
              <div
                className="feature-card__icon"
                style={{ background: feature.bg, color: feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.description}</p>
              <div
                className="feature-card__accent"
                style={{ background: feature.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
