import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "http://10.234.180.242:3000",
    "http://192.168.112.1:3000",
  ],
};

export default nextConfig;
