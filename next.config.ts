import type { NextConfig } from "next"

// Empty for the standalone sdk.atai.ink deployment; set SDK_BASE_PATH=/sdk-site only when mounted inside the flagship app.
const basePath = process.env.SDK_BASE_PATH || undefined

const nextConfig: NextConfig = {
  basePath,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
}

export default nextConfig
