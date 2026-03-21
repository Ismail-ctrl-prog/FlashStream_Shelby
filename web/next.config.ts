import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/shelby/:path*",
        destination: "https://api.testnet.shelby.xyz/shelby/:path*",
      },
    ];
  },
};

export default nextConfig;
