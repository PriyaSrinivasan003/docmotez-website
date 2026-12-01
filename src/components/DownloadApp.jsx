'use client'
import { motion } from 'framer-motion'
import { FaGooglePlay } from 'react-icons/fa'

const DownloadApp = () => {
  return (
    <section id="download" className="download">
      <div className="download__bg-shapes">
        <div className="download__shape download__shape--1" />
        <div className="download__shape download__shape--2" />
        <div className="download__shape download__shape--3" />
      </div>

      <div className="container download__inner">
        <motion.div
          className="download__content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag section-tag--light">Download Now</span>
          <h2 className="download__title">
            Take Control of Your Health Today
          </h2>
          <p className="download__subtitle">
            Download DocMotez and experience healthcare the way it should be —
            simple, accessible, and always available when you need it.
          </p>

          <div className="download__buttons">
            <motion.a
              href="https://play.google.com/store/apps/details?id=com.docmotez.patient"
              target="_blank"
              rel="noopener noreferrer"
              className="download__btn"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGooglePlay className="download__btn-icon" />
              <div className="download__btn-text">
                <span>GET IT ON</span>
                <strong>Google Play</strong>
              </div>
              <div className="download__btn-badge">Patient</div>
            </motion.a>

            <motion.a
              href="https://play.google.com/store/apps/details?id=com.docmotez.doctor"
              target="_blank"
              rel="noopener noreferrer"
              className="download__btn download__btn--gold"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGooglePlay className="download__btn-icon" />
              <div className="download__btn-text">
                <span>GET IT ON</span>
                <strong>Google Play</strong>
              </div>
              <div className="download__btn-badge">Doctor</div>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="download__visual"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
        >
          <div className="download__phone">
            <div className="download__phone-notch" />
            <div className="download__phone-screen">
              <img src="/logo.png" alt="DocMotez App" className="download__phone-logo" />
              <p className="download__phone-tagline">Your Trusted Clinical Partner</p>
              <div className="download__phone-features">
                <div className="download__phone-feature">📅 Book Appointments</div>
                <div className="download__phone-feature">📹 Video Consults</div>
                <div className="download__phone-feature">📋 Health Records</div>
                <div className="download__phone-feature">🔔 Smart Reminders</div>
              </div>
            </div>
          </div>
          {/* Floating notification cards */}
          <motion.div
            className="download__notification download__notification--1"
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span>✅</span> Appointment Confirmed
          </motion.div>
          <motion.div
            className="download__notification download__notification--2"
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span>💊</span> Prescription Ready
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default DownloadApp
