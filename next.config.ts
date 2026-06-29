import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/luxery-perfume",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
