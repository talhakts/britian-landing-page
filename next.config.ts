import type { NextConfig } from "next";

// Static export: the site is served as plain files by Cloudflare (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
