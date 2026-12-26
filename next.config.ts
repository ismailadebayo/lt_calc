import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',   // still static
  trailingSlash: true,
  images: {
    unoptimized: true,  // disable server-side optimization
  },
};

export default nextConfig;
