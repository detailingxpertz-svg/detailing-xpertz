import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  skipTrailingSlashRedirect: true,
  partialPrefetching: true,
};

export default nextConfig;
