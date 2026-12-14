import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tasbihly's legal addresses lead to the site-wide pages.
  redirects: async () => [
    { source: "/apps/tasbihly/privacy", destination: "/privacy#tasbihly", permanent: false },
    { source: "/apps/tasbihly/terms", destination: "/terms#apps", permanent: false },
  ],
  // Lets another device on the same network load the dev server. Development only.
  allowedDevOrigins: ["192.168.70.168"],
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
