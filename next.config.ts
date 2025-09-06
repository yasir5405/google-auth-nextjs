import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https", // optional but recommended
        hostname: "lh3.googleusercontent.com",
        port: "", // leave empty for default
        pathname: "/**", // allow all paths
      },
    ],
  },
};

export default nextConfig;
