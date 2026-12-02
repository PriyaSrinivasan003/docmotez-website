'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Realistic ECG: P wave → Q dip → tall R spike → S dip → T wave, 5 cycles
const ECG_PATH =
  // Cycle 1 (x offset 0)
  'M0 30 L25 30 ' +
  'L30 27 L35 30 ' +           // P wave
  'L42 30 L44 34 ' +           // Q dip
  'L46 4 ' +                   // R spike up
  'L48 50 ' +                  // S dip
  'L51 30 ' +                  // return baseline
  'L60 30 L68 21 L82 30 ' +   // T wave
  'L185 30 ' +
  // Cycle 2 (x offset 185)
  'L210 30 ' +
  'L215 27 L220 30 ' +
  'L227 30 L229 34 ' +
  'L231 4 ' +
  'L233 50 ' +
  'L236 30 ' +
  'L245 30 L253 21 L267 30 ' +
  'L370 30 ' +
  // Cycle 3 (x offset 370)
  'L395 30 ' +
  'L400 27 L405 30 ' +
  'L412 30 L414 34 ' +
  'L416 4 ' +
  'L418 50 ' +
  'L421 30 ' +
  'L430 30 L438 21 L452 30 ' +
  'L555 30 ' +
  // Cycle 4 (x offset 555)
  'L580 30 ' +
  'L585 27 L590 30 ' +
  'L597 30 L599 34 ' +
  'L601 4 ' +
  'L603 50 ' +
  'L606 30 ' +
  'L615 30 L623 21 L637 30 ' +
  'L740 30 ' +
  // Cycle 5 (x offset 740)
  'L765 30 ' +
  'L770 27 L775 30 ' +
  'L782 30 L784 34 ' +
  'L786 4 ' +
  'L788 50 ' +
  'L791 30 ' +
  'L800 30 L808 21 L822 30 ' +
  'L1000 30'

export default function ECGLine({ height = 48, className = '' }) {
  const pathRef = useRef(null)
  const glowRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    if (!pathRef.current || !glowRef.current) return

    // Get exact path length for seamless gapless loop
    const len = Math.ceil(pathRef.current.getTotalLength())
    const dash = Math.round(len * 0.17) // ~17% visible at once
    const gap = len - dash

    pathRef.current.style.strokeDasharray = `${dash} ${gap}`
    glowRef.current.style.strokeDasharray = `${dash} ${gap}`

    // Animate offset from len→0: segment sweeps left→right, loops seamlessly
    animRef.current = gsap.fromTo(
      [pathRef.current, glowRef.current],
      { strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 3.8, repeat: -1, ease: 'none' }
    )

    return () => animRef.current?.kill()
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
        {/* Background track */}
        <path
          d={ECG_PATH}
          stroke="rgba(39, 124, 185, 0.12)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Glow layer */}
        <path
          ref={glowRef}
          d={ECG_PATH}
          stroke="#EBA71E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="drop-shadow(0 0 8px rgba(235, 167, 30, 0.95))"
          opacity="0.75"
        />

        {/* Crisp gold line */}
        <path
          ref={pathRef}
          d={ECG_PATH}
          stroke="#EBA71E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
