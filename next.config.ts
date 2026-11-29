import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/pr4dhan/image/upload/**",
      },
    ],
  },
  // Fix for "Detected multiple lockfiles" warning
  outputFileTracingRoot: path.join(process.cwd()),
};

export default nextConfig;
