import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Mirror the WordPress URL structure so existing links and SEO survive.
  trailingSlash: true,
  // The old "4-day" URL sold the same 2-day retreat as /breathwork_icebath_experience/ — send visitors and SEO there.
  async redirects() {
    return [
      { source: "/4-day-breathwork-retreat-bali", destination: "/breathwork_icebath_experience/", permanent: true },
      { source: "/4-day-breathwork-retreat-bali/", destination: "/breathwork_icebath_experience/", permanent: true },
    ];
  },
  images: {
    qualities: [70, 75, 85],
    // Fewer generated widths = fewer Vercel image transformations and cache entries.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 31 days so Vercel doesn't re-transform (and re-bill) them.
    minimumCacheTTL: 2678400,
  },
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
