import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/case-studies/sugar-free-snack-brand-meta-ads",
        destination: "/case-studies/kianara-meta-ads",
        permanent: true,
      },
    ];
  },
  // Browsers keep pictures and video for a week. When you replace one, give the file a new name,
  // or returning visitors may see the old one for a while.
  async headers() {
    return [
      {
        source: "/:folder(reel|services|clients|brand_icons|newsletter)/:file(.+\\.(?:jpg|png|svg|webp|mp4))",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
      },
    ];
  },
};

export default nextConfig;
