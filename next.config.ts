import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // the old Locations page now lives on the contact page
  async redirects() {
    return [{ source: "/locations", destination: "/contact#locations", permanent: true }];
  },
  // sharper photos: every next/image is served at quality 90 (default is 75)
  images: { qualities: [90] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
