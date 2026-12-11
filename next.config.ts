import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",       // writes static files to ./out
  trailingSlash: true,    // /about -> /about/index.html, which S3 can serve
  images: { unoptimized: true },
};

export default nextConfig;