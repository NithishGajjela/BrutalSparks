/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: false,
  // Ensure proper page routing
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  // Disable strict mode for development if needed
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Fix workspace root warning
  outputFileTracingRoot: process.cwd(),
}

module.exports = nextConfig
