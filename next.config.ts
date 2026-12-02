import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the local network (e.g. a phone) open the dev
  // server at this machine's LAN address. Development only; no effect on
  // production builds.
  allowedDevOrigins: ["192.168.1.99"],
  // Deployed on a Cloudflare Worker (OpenNext), which has no built-in image
  // optimizer; images are served as-is. Compress files in public/ by hand.
  images: { unoptimized: true },
  // AgroIndex MCP moved from /agro (2026-12-02); keep old links working.
  async redirects() {
    return [{ source: "/agro", destination: "/agroindex-mcp", permanent: true }];
  },
};

export default nextConfig;
