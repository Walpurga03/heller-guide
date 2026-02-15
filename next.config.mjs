/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/heller-guide',
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  }
}

export default nextConfig
