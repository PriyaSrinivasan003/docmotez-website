'use client'
import { useInView } from 'react-intersection-observer'

const metrics = [
  {
    value: 500,
    suffix: '+',
    label: 'Board-Certified Doctors',
    sub: 'Verified Clinical Credentials',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
  {
    value: 50000,
    suffix: '+',
    label: 'Appointments Completed',
    sub: 'Across 14 Specialties',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    value: 99.8,
    suffix: '%',
    decimals: 1,
    label: 'Clinical Satisfaction',
    sub: 'Based on Verified Patient Reviews',
    iconPath: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M9 7a4 4 0 100 8 4 4 0 000-8z',
  },
  {
    value: 256,
    suffix: '-Bit',
    label: 'EHR Data Encryption',
    sub: 'HIPAA & Medical Privacy Standard',
    iconPath: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  },
]

export default function TrustMetrics() {
  const [ref] = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section className="trust-metrics-section" ref={ref}>
      <div className="container">
        <div className="metrics-box-navy">
          <div className="metrics-top-heading">
            <div className="subhead-pill-white">
              <span className="gold-dot"></span>
              <span>PROVEN CLINICAL RIGOR</span>
            </div>
            <h2 className="heading-playfair metrics-title-white">
              Delivering Trust Across Every Clinical Encounter
            </h2>
          </div>

          <div className="metrics-grid-4">
            {metrics.map((item) => {
              return (
                <div
                  key={item.label}
                  className="metric-counter-col"
                >
                  <div className="metric-icon-bubble">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={item.iconPath} />
                    </svg>
                  </div>
                  <div className="metric-huge-number">
                    <span>
                      {item.decimals
                        ? item.value.toFixed(item.decimals)
                        : item.value.toLocaleString()}
                    </span>
                    <span className="metric-gold-suffix">{item.suffix}</span>
                  </div>
                  <h4 className="metric-counter-label">{item.label}</h4>
                  <p className="metric-counter-sub">{item.sub}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
