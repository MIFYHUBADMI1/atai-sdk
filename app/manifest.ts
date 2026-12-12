import type { MetadataRoute } from "next"
import { SDK_DESCRIPTION } from "@/lib/sdk-content"

const basePath = process.env.SDK_BASE_PATH || ""

export default function sdkManifest(): MetadataRoute.Manifest {
  return {
    name: "Atai SDK — One key. Every capability.",
    short_name: "Atai SDK",
    description: SDK_DESCRIPTION,
    id: `${basePath}/`,
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    orientation: "any",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "en",
    dir: "ltr",
    categories: ["developer tools", "productivity", "business"],
    icons: [
      { src: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${basePath}/favicon.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${basePath}/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: `${basePath}/icon.svg`, sizes: "any", type: "image/svg+xml" },
    ],
  }
}
