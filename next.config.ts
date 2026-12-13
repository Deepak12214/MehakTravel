import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Source assets include very large SVG/PNG files; serve them as-is instead of re-encoding.
  images: { unoptimized: true },
};

export default nextConfig;
