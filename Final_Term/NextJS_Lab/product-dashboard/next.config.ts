import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is switched off on purpose. The lab sheet uses the classic
  // rendering model: a page is static by default, and "force-dynamic" makes it
  // render on every request (see src/app/rendering).
  cacheComponents: false,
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
