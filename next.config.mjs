/** @type {import('next').NextConfig} */
export default {
  output: "export",
  trailingSlash: true,
  // Images are pre-optimized to WebP in public/images; static export has no image server.
  images: { unoptimized: true },
  // Dev only: let phones on the local network load dev scripts (e.g. http://192.168.x.x:3000).
  // Without this Next blocks them and the page renders but nothing interactive works.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
};
