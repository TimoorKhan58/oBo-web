import type { NextConfig } from "next";

const staticPreview = process.env.OBO_PRIVATE_PREVIEW === "1";

const nextConfig: NextConfig = {
  output: staticPreview ? "export" : undefined,
  trailingSlash: staticPreview || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
