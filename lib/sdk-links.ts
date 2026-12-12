export const PLATFORM = "https://atai.ink"
export const SDK_SITE = (process.env.NEXT_PUBLIC_SDK_SITE_URL || "https://sdk.atai.ink").replace(/\/$/, "")
export const NPM_PACKAGE_URL = "https://www.npmjs.com/package/@atai-group/sdk"

export const sdkLink = (path: string) => (path.startsWith("/") ? path : `/${path}`)
export const platformLink = (path: string) => `${PLATFORM}${path.startsWith("/") ? path : `/${path}`}`

export const featuresLink = () => sdkLink("/features")
export const featureLink = (slug: string) => sdkLink(`/features/${slug}`)

export const docsLink = () => platformLink("/docs")
export const runtimeDocsLink = () => platformLink("/docs/runtime-api")
export const referenceLink = (hash?: string) => platformLink(`/sdk/reference${hash ? `#${hash}` : ""}`)
export const pricingLink = () => platformLink("/pricing")
export const blogLink = () => platformLink("/blog")
export const resourcesLink = () => platformLink("/resources")
export const developersLink = () => platformLink("/developers")
export const playgroundLink = () => platformLink("/developers/playground")
export const registerLink = () => platformLink("/register")
export const loginLink = () => platformLink("/login")

export const isExternal = (href: string) => /^https?:\/\//.test(href)
