import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export in `out/`, hosted on GitHub Pages. Cache Components and
  // Partial Prefetching are not supported with `output: "export"`.
  output: "export",
  // GitHub Pages serves project sites from /<repo>; the deploy workflow sets this.
  basePath: process.env.PAGES_BASE_PATH || undefined,
  trailingSlash: true,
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
