'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const stats = [
  { value: 500, suffix: '+', label: 'Verified Doctors', color: '#2B7CB3' },
  { value: 10000, suffix: '+', label: 'Happy Patients', color: '#E8A838' },
  { value: 50000, suffix: '+', label: 'Appointments Booked', color: '#38B2AC' },
  { value: 4.8, suffix: '★', label: 'App Rating', decimals: 1, color: '#8B5CF6' },
]

const Stats = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="stats" ref={ref}>
      <div className="stats__bg-pattern" />
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <div className="stat-card__value" style={{ color: stat.color }}>
                {inView && (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    decimals={stat.decimals || 0}
                    separator=","
                  />
                )}
                <span className="stat-card__suffix">{stat.suffix}</span>
              </div>
              <div className="stat-card__label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
