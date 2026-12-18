import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Gera .next/standalone com só o necessário em runtime (usado no Dockerfile).
  output: "standalone",
  reactCompiler: true,
  typedRoutes: true,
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
