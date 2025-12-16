import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // make sure all the images are supported from any website
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
