import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The alternate homepages were retired by the Final Design Brief; keep old links working.
  async redirects() {
    return [
      { source: "/home-2", destination: "/", permanent: true },
      { source: "/home-3", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
