'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ECGLine({ height = 48, className = '' }) {
  const pathRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    if (!pathRef.current) return

    // Pulse animation across the ECG vector
    gsap.fromTo(
      [pathRef.current, glowRef.current],
      { strokeDashoffset: 1200 },
      {
        strokeDashoffset: 0,
        duration: 3.5,
        repeat: -1,
        ease: 'none',
      }
    )
  }, [])

  return (
    <div className={`ecg-container ${className}`} style={{ width: '100%', overflow: 'hidden', height }}>
      <svg
        viewBox="0 0 1000 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', display: 'block' }}
        preserveAspectRatio="none"
      >
        {/* Subtle background track */}
        <path
          d="M0 30 L280 30 L300 28 L310 32 L320 30 L350 30 L360 8 L375 52 L390 18 L405 38 L415 30 L450 30 L470 24 L485 30 L600 30 L630 30 L650 28 L660 32 L670 30 L700 30 L710 8 L725 52 L740 18 L755 38 L765 30 L800 30 L820 24 L835 30 L1000 30"
          stroke="rgba(39, 124, 185, 0.12)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Glow pass */}
        <path
          ref={glowRef}
          d="M0 30 L280 30 L300 28 L310 32 L320 30 L350 30 L360 8 L375 52 L390 18 L405 38 L415 30 L450 30 L470 24 L485 30 L600 30 L630 30 L650 28 L660 32 L670 30 L700 30 L710 8 L725 52 L740 18 L755 38 L765 30 L800 30 L820 24 L835 30 L1000 30"
          stroke="#EBA71E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="180 1020"
          filter="drop-shadow(0 0 8px rgba(235, 167, 30, 0.9))"
          opacity="0.8"
        />

        {/* Crisp medical gold active ECG line */}
        <path
          ref={pathRef}
          d="M0 30 L280 30 L300 28 L310 32 L320 30 L350 30 L360 8 L375 52 L390 18 L405 38 L415 30 L450 30 L470 24 L485 30 L600 30 L630 30 L650 28 L660 32 L670 30 L700 30 L710 8 L725 52 L740 18 L755 38 L765 30 L800 30 L820 24 L835 30 L1000 30"
          stroke="#EBA71E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="180 1020"
        />
      </svg>
    </div>
  )
}
