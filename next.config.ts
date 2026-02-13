import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy API requests to existing Tomcat backend
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || 'https://testcrm.carsale.uz';
    
    return [
      // Main business API endpoints
      {
        source: '/b/:path*',
        destination: `${backendUrl}/b/:path*`,
      },
      // Utility endpoints (session, etc.)
      {
        source: '/util/:path*',
        destination: `${backendUrl}/util/:path*`,
      },
    ];
  },
  
  // Handle images from the backend
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'testcrm.carsale.uz',
      },
      {
        protocol: 'https',
        hostname: 'crm.carsale.uz',
      },
    ],
  },
};

export default nextConfig;
