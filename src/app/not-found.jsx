'use client'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '120px 20px' }}>
      <h1 style={{ fontSize: '3rem', color: '#172C3B' }}>404</h1>
      <p style={{ color: '#555', marginBottom: '24px' }}>Page not found.</p>
      <Link href="/" style={{ color: '#277CB9', fontWeight: 600 }}>Go Home</Link>
    </div>
  )
}
