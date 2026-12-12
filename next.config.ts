import type { NextConfig } from "next";

// Company pages moved to the CloudCap Technologies site on 2026-12-12; m365pro.io is now the free-tools home.
// (public/_redirects is ignored by the next-on-pages build, so redirects live here.)
const MOVED = ["pricing", "terms", "refund", "services", "contact", "about"];

const nextConfig: NextConfig = {
  async redirects() {
    return MOVED.map((p) => ({ source: `/${p}`, destination: `https://cloudcaptechnologies.com/${p}`, permanent: true }));
  },
};

export default nextConfig;
