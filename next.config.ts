import type { NextConfig } from "next";

// basePath is injected at build time (e.g. "/your-repo") for GitHub Pages
// project sites. Leave NEXT_PUBLIC_BASE_PATH empty for root deployments.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
