import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // app/global-not-found.tsx: 404 for unmatched URLs (root layout lives in a route group)
    globalNotFound: true,
  },
};

export default nextConfig;
