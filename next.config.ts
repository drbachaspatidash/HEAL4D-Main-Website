import type { NextConfig } from "next";

const allowedOrigin =
  process.env.CORS_ALLOWED_ORIGIN?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "*";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          ...(allowedOrigin !== "*"
            ? [{ key: "Access-Control-Allow-Credentials", value: "true" }]
            : []),
          { key: "Access-Control-Allow-Origin", value: allowedOrigin },
          { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,POST" },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "Authorization, X-API-Key, X-CSRF-Token, X-Requested-With, Accept, Content-Type",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
