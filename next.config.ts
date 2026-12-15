import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The alternate homepages were retired by the Final Design Brief; keep old links working.
  async redirects() {
    return [
      { source: "/home-2", destination: "/", permanent: true },
      { source: "/home-3", destination: "/", permanent: true },
      // December 2026 catalogue: the grid jar became two products; the shot glasses were taken off for now.
      { source: "/shop/grid-glass-jar", destination: "/shop/amber-grid-glass-jar", permanent: true },
      { source: "/shop/multi-color-shot-glasses", destination: "/shop", permanent: false },
    ];
  },
};

export default nextConfig;
