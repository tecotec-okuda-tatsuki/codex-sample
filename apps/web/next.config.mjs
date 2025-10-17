/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@codex/ui", "@codex/contracts", "@codex/domain"],
  experimental: {
    turbo: {
      resolveAlias: {
        "@codex/domain": "@codex/domain",
        "@codex/contracts": "@codex/contracts",
        "@codex/ui": "@codex/ui"
      }
    }
  },
  eslint: {
    // We run lint separately via root scripts.
    ignoreDuringBuilds: false
  },
  typescript: {
    ignoreBuildErrors: false
  }
};

export default nextConfig;
