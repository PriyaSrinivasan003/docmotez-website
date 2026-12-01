'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Stethoscope,
  Building,
  Activity,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
  Users,
} from 'lucide-react'

export default function DashboardShowcase() {
  const [activeTab, setActiveTab] = useState('patient')

  return (
    <section id="dashboards" className="dashboards-showcase-section">
      <div className="container">
        {/* Header */}
        <div className="section-head-center">
          <div className="subhead-pill">
            <span className="gold-dot"></span>
            <span>ELEGANT SAAS DASHBOARDS</span>
          </div>
          <h2 className="section-title-large heading-playfair">
            Unified Clinical Intelligence <br />
            <span className="highlight-text-royal">For Every Healthcare Stakeholder.</span>
          </h2>
          <p className="section-desc-center">
            DocMotez delivers specialized dashboard interfaces tailored for patients, practicing
            specialists, and hospital administrators.
          </p>

          {/* Interactive Switcher */}
          <div className="dashboard-switcher-tabs">
            <button
              className={`switcher-tab ${activeTab === 'patient' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('patient')}
            >
              <User size={16} />
              <span>Patient Health Portal</span>
            </button>

            <button
              className={`switcher-tab ${activeTab === 'doctor' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('doctor')}
            >
              <Stethoscope size={16} />
              <span>Doctor Clinical Console</span>
            </button>

            <button
              className={`switcher-tab ${activeTab === 'admin' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <Building size={16} />
              <span>Hospital & Clinic Admin</span>
            </button>
          </div>
        </div>

        {/* Dashboard Display Frame */}
        <div className="saas-browser-mockup">
          <div className="browser-chrome-bar">
            <div className="browser-dots">
              <span className="b-dot b-red"></span>
              <span className="b-dot b-yellow"></span>
              <span className="b-dot b-green"></span>
            </div>
            <div className="browser-address">
              <ShieldCheck size={13} className="text-royal" />
              <span>https://clinical.docmotez.com/v2/{activeTab}-portal</span>
            </div>
            <div className="browser-secure-badge">256-Bit Encrypted</div>
          </div>

          <div className="browser-viewport">
            <AnimatePresence mode="wait">
              {activeTab === 'patient' && (
                <motion.div
                  key="patient-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="dashboard-screen"
                >
                  {/* Top Bar inside dashboard */}
                  <div className="dash-top-row">
                    <div>
                      <h4 className="dash-welcome">Good Morning, Eleanor Vance</h4>
                      <p className="dash-meta-text">Patient ID: #DM-88294 • Blood Group: A+ Positive</p>
                    </div>
                    <div className="dash-quick-pills">
                      <span className="dash-pill-gold">Upcoming Appointment: 2:30 PM Today</span>
                    </div>
                  </div>

                  {/* 3 Metric Cards */}
                  <div className="dash-metrics-grid">
                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <Activity size={18} className="text-royal" />
                        <span>Blood Pressure</span>
                      </div>
                      <div className="metric-num">118 / 78 <span className="metric-unit">mmHg</span></div>
                      <div className="metric-status text-green">Optimal Range • Synchronized 10m ago</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <Calendar size={18} className="text-gold" />
                        <span>Next Consultation</span>
                      </div>
                      <div className="metric-num">Dr. Marcus Lin</div>
                      <div className="metric-status text-royal">Video Telehealth • Confirmed</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <FileCheck size={18} className="text-royal" />
                        <span>Active Rx Prescriptions</span>
                      </div>
                      <div className="metric-num">3 Medications</div>
                      <div className="metric-status text-gold">Refill due in 12 days</div>
                    </div>
                  </div>

                  {/* Clinical Timeline / EHR records */}
                  <div className="dash-panel-white">
                    <div className="panel-title-row">
                      <h5>Recent Clinical Records & Diagnostic Tests</h5>
                      <span className="link-action">View All Archives (14)</span>
                    </div>
                    <div className="dash-records-table">
                      <div className="table-header-row">
                        <span>Date</span>
                        <span>Clinical Service</span>
                        <span>Specialist</span>
                        <span>Status</span>
                        <span>Action</span>
                      </div>
                      <div className="table-data-row">
                        <span>Nov 24, 2026</span>
                        <strong>Complete Blood Count (CBC)</strong>
                        <span>Dr. Sarah Jenkins</span>
                        <span className="badge-tag-green">Normal Values</span>
                        <span className="text-royal font-600">Download PDF</span>
                      </div>
                      <div className="table-data-row">
                        <span>Nov 18, 2026</span>
                        <strong>Echocardiogram Telemetry</strong>
                        <span>Dr. Alexander Vance</span>
                        <span className="badge-tag-green">Verified</span>
                        <span className="text-royal font-600">View Scans</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'doctor' && (
                <motion.div
                  key="doctor-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="dashboard-screen"
                >
                  <div className="dash-top-row">
                    <div>
                      <h4 className="dash-welcome">Dr. Alexander Vance, MD, FACC</h4>
                      <p className="dash-meta-text">Department: Cardiology • Clinic: Central Care Suites #402</p>
                    </div>
                    <div className="dash-quick-pills">
                      <span className="dash-pill-blue">Active Patients in Queue: 6 Waiting</span>
                    </div>
                  </div>

                  <div className="dash-metrics-grid">
                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <Users size={18} className="text-royal" />
                        <span>Scheduled Today</span>
                      </div>
                      <div className="metric-num">18 Patients</div>
                      <div className="metric-status text-royal">11 In-Clinic • 7 Video Consultations</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <Clock size={18} className="text-gold" />
                        <span>Average Consultation</span>
                      </div>
                      <div className="metric-num">16.4 Min</div>
                      <div className="metric-status text-green">On Schedule (0 Delay)</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <CheckCircle2 size={18} className="text-royal" />
                        <span>Pending E-Rx Approvals</span>
                      </div>
                      <div className="metric-num">2 Reviews</div>
                      <div className="metric-status text-gold">Ready for Digital Signature</div>
                    </div>
                  </div>

                  {/* Doctor Queue table */}
                  <div className="dash-panel-white">
                    <div className="panel-title-row">
                      <h5>Live Patient Queue (Smart Triage)</h5>
                      <span className="live-pill">Live Telemetry Active</span>
                    </div>
                    <div className="dash-records-table">
                      <div className="table-header-row">
                        <span>Token #</span>
                        <span>Patient Name</span>
                        <span>Reason / Symptoms</span>
                        <span>Vitals Check</span>
                        <span>Action</span>
                      </div>
                      <div className="table-data-row queue-active-row">
                        <span className="token-num">#04</span>
                        <strong>Michael Chen (54y)</strong>
                        <span>Routine Post-Op Follow-up</span>
                        <span className="text-green font-600">BP: 124/82 • HR: 68</span>
                        <button className="btn-table-action btn-gold-accent">Call into Room 2</button>
                      </div>
                      <div className="table-data-row">
                        <span className="token-num">#05</span>
                        <strong>Sarah Al-Mansoor (31y)</strong>
                        <span>Hypertension assessment</span>
                        <span className="text-royal font-600">BP: 138/88 • HR: 84</span>
                        <button className="btn-table-action btn-outline-navy">Triage Chart</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'admin' && (
                <motion.div
                  key="admin-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="dashboard-screen"
                >
                  <div className="dash-top-row">
                    <div>
                      <h4 className="dash-welcome">St. Jude Medical Center — Multi-Clinic Console</h4>
                      <p className="dash-meta-text">Administrator: Master Operations Tier • 4 Hospital Campuses</p>
                    </div>
                    <div className="dash-quick-pills">
                      <span className="dash-pill-green">System Status: 99.98% Uptime</span>
                    </div>
                  </div>

                  <div className="dash-metrics-grid">
                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <TrendingUp size={18} className="text-royal" />
                        <span>Daily Patient Throughput</span>
                      </div>
                      <div className="metric-num">342 Patients</div>
                      <div className="metric-status text-green">+14% vs. Last Thursday</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <Building size={18} className="text-gold" />
                        <span>Active Clinical Duty MDs</span>
                      </div>
                      <div className="metric-num">48 Specialists</div>
                      <div className="metric-status text-royal">12 Departments Staffed</div>
                    </div>

                    <div className="dash-metric-card">
                      <div className="metric-head">
                        <AlertCircle size={18} className="text-royal" />
                        <span>Bed & ICU Capacity</span>
                      </div>
                      <div className="metric-num">82% Allocated</div>
                      <div className="metric-status text-green">14 Emergency Beds Open</div>
                    </div>
                  </div>

                  <div className="dash-panel-white">
                    <div className="panel-title-row">
                      <h5>Multi-Specialty Operational Efficiency</h5>
                      <span className="badge-tag-gold">Audited Weekly</span>
                    </div>
                    <div className="dash-records-table">
                      <div className="table-header-row">
                        <span>Department</span>
                        <span>Consulting Physicians</span>
                        <span>Avg Wait Time</span>
                        <span>Satisfaction Index</span>
                      </div>
                      <div className="table-data-row">
                        <strong>Cardiovascular & Thoracic</strong>
                        <span>8 Senior Fellows</span>
                        <span>12.5 mins</span>
                        <span className="text-green font-600">4.96 / 5.0 (99.2%)</span>
                      </div>
                      <div className="table-data-row">
                        <strong>Neurology & Diagnostics</strong>
                        <span>6 Specialists</span>
                        <span>14.1 mins</span>
                        <span className="text-green font-600">4.91 / 5.0 (98.6%)</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
