import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**.fbcdn.net", pathname: "/**" },
      { protocol: "https", hostname: "**cdninstagram.com", pathname: "/**" },
      { protocol: "https", hostname: "instagram.flyp1-1.fna.fbcdn.net", pathname: "/**" },
    ],
  },
};

export default nextConfig;
