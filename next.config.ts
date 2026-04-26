import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Render/Docker deployments
  output: "standalone",
};

export default nextConfig;
