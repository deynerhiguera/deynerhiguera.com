import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // English is served without a prefix, Spanish under /es.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/:path((?!(?:en|es)(?:/|$)|_next/).*)", destination: "/en/:path" },
    ];
  },
};

export default nextConfig;
