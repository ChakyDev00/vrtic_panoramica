import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/site-routes";

const isProduction = process.env.NODE_ENV === "production";
// Preserve the Pages preview; Vercel and build:server run a full Next.js app.
const staticExport = isProduction && process.env.DEPLOY_TARGET !== "server" && process.env.VERCEL !== "1";
const basePath = staticExport ? "/vrtic_panoramica" : "";

const nextConfig: NextConfig = {
  output: staticExport ? "export" : undefined,
  basePath,
  trailingSlash: true,
  ...(staticExport ? {} : {
    redirects: async () => [{
      source: "/studio/:path*",
      destination: "https://panoramica-l5bwhvuy.sanity.studio/:path*",
      permanent: false,
    }, ...legacyRedirects.map(redirect => ({ ...redirect, permanent: true }))],
  }),
  images: {
    // Local WebP files are already optimized; SiteImage uses a Sanity CDN
    // loader for responsive CMS images, also when serving a static export.
    unoptimized: false,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Use the documented fetch/ISR model consistently in development and production.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
