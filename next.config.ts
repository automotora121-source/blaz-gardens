import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // sitio 100% estático: `npm run build` genera /out
  // Export estático: las versiones de cada foto se generan antes del build (scripts/make-images.mjs)
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes: [400, 640, 828, 1080, 1600, 1920], imageSizes: [96, 256] },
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
