/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'mle14q4hkq33.i.optimole.com' },
      { protocol: 'https', hostname: 'docmotez.com' },
    ],
  },
}

export default nextConfig
