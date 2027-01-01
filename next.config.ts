import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  images: {
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
