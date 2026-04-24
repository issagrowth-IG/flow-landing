import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/flow-landing",
  images: { unoptimized: true },
};

export default nextConfig;
