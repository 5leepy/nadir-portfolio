import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standard Vercel SSG runtime (intentionally NOT output: 'export')
  // Keeps next/image, dynamic OG routes, and future v2 Route Handlers unlocked.
  reactStrictMode: true,
};

export default nextConfig;
