/** @type {import('next').NextConfig} */
// ============================================================================
// NEXT.JS CONFIGURATION - BTL_IOT FRONTEND
// Cấu hình hỗ trợ PWA, môi trường API và tối ưu hóa hình ảnh
// ============================================================================

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    NEXT_PUBLIC_FIREBASE_DATABASE_URL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || 'https://btl-iot-van-chi-do-default-rtdb.firebaseio.com'
  },
  images: {
    domains: ['localhost', 'firebasestorage.googleapis.com'],
    unoptimized: true
  }
};

module.exports = nextConfig;
