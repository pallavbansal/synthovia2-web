/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Self-contained server output used by the Docker image (Coolify).
  output: "standalone",
  eslint: {
    // Lint runs separately; don't fail production image builds on lint config drift.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
