'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ShieldCheck, MapPin, Calendar, Clock, Video, CheckCircle2 } from 'lucide-react'

const verifiedDoctors = [
  {
    name: 'Dr. Alexander Vance',
    title: 'MD, FACC • Chief of Cardiovascular Medicine',
    specialty: 'Interventional Cardiology',
    experience: '16 Years Exp.',
    hospital: 'Central Heart & Vascular Institute',
    rating: '4.9',
    reviews: '520 Reviews',
    availability: 'Available Today • 3 Slots',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop',
    modes: ['In-Clinic', 'Video Telehealth'],
  },
  {
    name: 'Dr. Sarah Al-Mansoor',
    title: 'MD, FAAN • Consultant Neurologist',
    specialty: 'Clinical Neurology & Neurogenetics',
    experience: '13 Years Exp.',
    hospital: 'St. Jude Specialty Hospital',
    rating: '4.95',
    reviews: '412 Reviews',
    availability: 'Available Tomorrow • 10:00 AM',
    image: 'https://images.unsplash.com/photo-1594824813583-b5413346b026?q=80&w=600&auto=format&fit=crop',
    modes: ['In-Clinic', 'Video Telehealth'],
  },
  {
    name: 'Dr. Marcus Reynolds',
    title: 'MD, FAAP • Senior Pediatric Specialist',
    specialty: 'Pediatric Medicine & Child Wellness',
    experience: '18 Years Exp.',
    hospital: 'Children First Clinical Center',
    rating: '4.88',
    reviews: '640 Reviews',
    availability: 'Available Today • 4:15 PM',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop',
    modes: ['In-Clinic', 'Video Telehealth'],
  },
]

export default function DoctorProfiles() {
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [bookedStatus, setBookedStatus] = useState(false)

  const handleBook = (doc) => {
    setSelectedDoctor(doc)
    setBookedStatus(true)
    setTimeout(() => {
      setBookedStatus(false)
    }, 3500)
  }

  return (
    <section id="doctors" className="doctors-section">
      <div className="container">
        <div className="section-head-center">
          <div className="subhead-pill">
            <span className="gold-dot"></span>
            <span>VERIFIED CLINICAL FACULTY</span>
          </div>
          <h2 className="section-title-large heading-playfair">
            Meet Board-Certified <br />
            <span className="highlight-text-royal">Medical Specialists.</span>
          </h2>
          <p className="section-desc-center">
            Every physician on the DocMotez platform undergoes multi-tier credential verification,
            ensuring high clinical competency, verifiable licensing, and patient-first medical care.
          </p>
        </div>

        {bookedStatus && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="booking-alert-toast"
          >
            <CheckCircle2 size={20} className="text-green" />
            <div>
              <strong>Appointment Request Transmitted</strong>
              <p>Connecting to {selectedDoctor?.name}'s clinic calendar via DocMotez engine.</p>
            </div>
          </motion.div>
        )}

        <div className="doctors-grid">
          {verifiedDoctors.map((doc, index) => (
            <motion.div
              key={doc.name}
              className="doctor-profile-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
            >
              {/* Doctor Photo with verified badge */}
              <div className="doctor-photo-container">
                <img src={doc.image} alt={doc.name} className="doctor-card-photo" />
                <div className="doctor-verified-badge">
                  <ShieldCheck size={14} />
                  <span>Verified License</span>
                </div>
                <div className="doctor-rating-pill">
                  <Star size={13} fill="#EBA71E" color="#EBA71E" />
                  <span>{doc.rating}</span>
                  <span className="rating-count">({doc.reviews})</span>
                </div>
              </div>

              {/* Details */}
              <div className="doctor-card-content">
                <div className="doc-specialty-tag">{doc.specialty}</div>
                <h3 className="doctor-card-name">{doc.name}</h3>
                <p className="doctor-card-title">{doc.title}</p>

                <div className="doc-meta-info">
                  <div className="doc-meta-item">
                    <MapPin size={15} className="text-royal" />
                    <span>{doc.hospital}</span>
                  </div>
                  <div className="doc-meta-item">
                    <Clock size={15} className="text-gold" />
                    <span>{doc.experience}</span>
                  </div>
                </div>

                <div className="doc-consult-modes">
                  {doc.modes.map((mode) => (
                    <span key={mode} className="consult-mode-badge">
                      {mode === 'Video Telehealth' ? <Video size={12} /> : <Calendar size={12} />}
                      <span>{mode}</span>
                    </span>
                  ))}
                </div>

                <div className="doc-card-action">
                  <div className="doc-avail-note">
                    <span className="avail-pulse"></span>
                    <span>{doc.availability}</span>
                  </div>
                  <button
                    onClick={() => handleBook(doc)}
                    className="btn-gold-shine btn-primary-blue doc-book-btn"
                  >
                    <span>Book Consultation</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
