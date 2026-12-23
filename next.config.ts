import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // No image optimizer on static hosting: compress images before adding them.
  images: { unoptimized: true },
};

export default nextConfig;
