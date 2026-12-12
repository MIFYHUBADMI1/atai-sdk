import type { Metadata, Viewport } from "next"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { SiteBackground } from "@/components/background/site-background"
import { SDK_DESCRIPTION, SDK_TAGLINE } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SDK_SITE),
  title: {
    default: `Atai SDK — ${SDK_TAGLINE}`,
    template: "%s | Atai SDK",
  },
  description: SDK_DESCRIPTION,
  applicationName: "Atai SDK",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Atai SDK",
    url: SDK_SITE,
    title: `Atai SDK — ${SDK_TAGLINE}`,
    description: SDK_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Atai SDK" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Atai SDK — ${SDK_TAGLINE}`,
    description: SDK_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistMono.variable} font-mono antialiased`} suppressHydrationWarning>
        <SiteBackground>{children}</SiteBackground>
      </body>
    </html>
  )
}
