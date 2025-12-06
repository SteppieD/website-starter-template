import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // For static export to Hostinger
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
