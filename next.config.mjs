/** @type {import('next').NextConfig} */

// Using a custom domain (videotogif.codelove.in) so basePath is root
const isProd = process.env.NODE_ENV === "production";
const basePath = "";

const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  // INSIDE_BASE_PATH is set only by codelove-parent-domain/scripts/build-inside.mjs, for the copy at codelove.in/products/videotogif/.
  basePath: process.env.INSIDE_BASE_PATH || basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: isProd
      ? "https://videotogif.codelove.in"
      : "http://localhost:3000",
  },
};

export default nextConfig;
