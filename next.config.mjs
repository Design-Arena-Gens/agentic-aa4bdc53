/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
    optimizePackageImports: ["date-fns", "zustand"]
  }
};

export default nextConfig;
