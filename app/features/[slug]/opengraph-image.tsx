import { ImageResponse } from "next/og"
import { getSdkFeature, sdkFeatureSlugs } from "@/lib/sdk-content"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Atai SDK feature"

export function generateStaticParams() {
  return sdkFeatureSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feature = getSdkFeature(slug)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ width: "52px", height: "52px", background: "#FFC700" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ fontSize: "26px", letterSpacing: "0.18em", textTransform: "uppercase" }}>Atai SDK</span>
            <span style={{ fontSize: "16px", color: "#FFC700", letterSpacing: "0.18em", textTransform: "uppercase" }}>
              One key. Every capability.
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span style={{ fontSize: "22px", color: "#FFC700", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            {feature?.eyebrow ?? "Typed capability"}
          </span>
          <span style={{ fontSize: "74px", lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            {feature?.name ?? "Atai SDK"}
          </span>
          <span style={{ fontSize: "30px", color: "#b3b3b3", maxWidth: "920px", lineHeight: 1.35 }}>
            {feature?.tagline ?? "One project-scoped key for every capability."}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#b3b3b3" }}>
          <span>{feature?.namespace ?? "@atai-group/sdk"}</span>
          <span>sdk.atai.ink</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
