import type { Metadata, Viewport } from "next"
import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"
import { AtaiAnalytics } from "@/components/analytics/atai-analytics"
import { SiteBackground } from "@/components/background/site-background"
import { JsonLd } from "@/components/structured-data"
import { SDK_DESCRIPTION, SDK_TAGLINE } from "@/lib/sdk-content"
import { NPM_PACKAGE_URL, PLATFORM, SDK_SITE } from "@/lib/sdk-links"
import {
  organizationSchema,
  softwareApplicationSchema,
  softwareSourceCodeSchema,
  websiteSchema,
} from "@/lib/structured-data"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const sentient = localFont({
  src: [
    { path: "./fonts/Sentient-Extralight.woff", weight: "200", style: "normal" },
    { path: "./fonts/Sentient-LightItalic.woff", weight: "300", style: "italic" },
  ],
  variable: "--font-sentient-family",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
})

export const metadata: Metadata = {
  metadataBase: new URL(SDK_SITE),
  title: {
    default: `Atai SDK — ${SDK_TAGLINE}`,
    template: "%s | Atai SDK",
  },
  description: SDK_DESCRIPTION,
  applicationName: "Atai SDK",
  keywords: [
    "Atai SDK",
    "@atai-group/sdk",
    "TypeScript SDK",
    "Runtime API",
    "AI API",
    "payments API",
    "product analytics API",
    "transactional email API",
    "web search API",
    "geocoding API",
    "realtime notifications API",
    "vector database API",
    "booking API",
    "web scraping API",
    "text to speech API",
    "one API key",
  ],
  authors: [{ name: "Atai", url: PLATFORM }],
  creator: "Atai",
  publisher: "Atai",
  category: "developer tools",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [{ url: "/llms.txt", title: "LLM index" }, { url: "/llms-full.txt", title: "LLM full content" }],
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-light-32x32.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", type: "image/png", sizes: "32x32", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  appleWebApp: {
    capable: true,
    title: "Atai SDK",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: "Atai SDK",
    url: SDK_SITE,
    title: `Atai SDK — ${SDK_TAGLINE}`,
    description: SDK_DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Atai SDK — one key, every capability" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Atai SDK — ${SDK_TAGLINE}`,
    description: SDK_DESCRIPTION,
    images: ["/og-image.png"],
    ...(process.env.NEXT_PUBLIC_TWITTER_SITE ? { site: process.env.NEXT_PUBLIC_TWITTER_SITE } : {}),
    ...(process.env.NEXT_PUBLIC_TWITTER_CREATOR ? { creator: process.env.NEXT_PUBLIC_TWITTER_CREATOR } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  other: {
    "npm-package": NPM_PACKAGE_URL,
    "msapplication-config": "/browserconfig.xml",
    "msapplication-TileColor": "#000000",
  },
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistMono.variable} ${sentient.variable} font-mono antialiased`} suppressHydrationWarning>
        <JsonLd
          data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), softwareSourceCodeSchema()]}
        />
        <SiteBackground>{children}</SiteBackground>
        <AtaiAnalytics />
      </body>
    </html>
  )
}
