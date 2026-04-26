import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable static image optimization for JPEG sequences
  images: {
    unoptimized: true, // We're managing frames manually via canvas
  },
}

export default nextConfig
