import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The sketchbook used to live at /sketchbook; keep shared links working.
  async redirects() {
    return [{ source: "/sketchbook", destination: "/", permanent: true }];
  },
};

export default nextConfig;
