import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: `npm run build` gera a pasta `out/` (servida pelo nginx).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,

  experimental: {
    agentFeedback: true,
  },
  // Cache Components e Partial Prefetching ainda não funcionam com `output: 'export'`.
  cacheComponents: false,
  partialPrefetching: false,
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
