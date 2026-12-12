import {
  SDK_CONTENT_REVIEWED,
  SDK_DESCRIPTION,
  SDK_FEATURES,
  SDK_PACKAGE,
  SDK_VERSION,
  type SdkFaq,
} from "@/lib/sdk-content"
import {
  GITHUB_REPO_URL,
  NPM_PACKAGE_URL,
  PLATFORM,
  SDK_SITE,
  docsLink,
  pricingLink,
  referenceLink,
} from "@/lib/sdk-links"

type Json = Record<string, unknown>

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Atai",
    url: PLATFORM,
    logo: `${SDK_SITE}/favicon.png`,
    description: "Atai gives apps one project-scoped key for AI, data, payments, messaging and analytics.",
    sameAs: [NPM_PACKAGE_URL, GITHUB_REPO_URL, PLATFORM],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "security",
      email: "security@atai.ink",
      availableLanguage: "English",
    },
  }
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Atai SDK",
    url: SDK_SITE,
    description: SDK_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "Atai", url: PLATFORM },
  }
}

export function softwareApplicationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Atai SDK",
    alternateName: SDK_PACKAGE,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Node.js, serverless, edge runtimes, browsers",
    softwareVersion: SDK_VERSION,
    description: SDK_DESCRIPTION,
    url: SDK_SITE,
    downloadUrl: NPM_PACKAGE_URL,
    installUrl: NPM_PACKAGE_URL,
    programmingLanguage: "TypeScript",
    featureList: SDK_FEATURES.map((feature) => feature.name),
    screenshot: `${SDK_SITE}/og-image.png`,
    sameAs: [NPM_PACKAGE_URL, GITHUB_REPO_URL],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Start with 500 free credits; no card required.",
      url: pricingLink(),
    },
    publisher: { "@type": "Organization", name: "Atai", url: PLATFORM },
    documentation: docsLink(),
    softwareHelp: referenceLink(),
  }
}

export function softwareSourceCodeSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: SDK_PACKAGE,
    description: SDK_DESCRIPTION,
    codeRepository: GITHUB_REPO_URL,
    programmingLanguage: "TypeScript",
    runtimePlatform: "Node.js 18+, serverless, edge runtimes, browsers",
    version: SDK_VERSION,
    url: SDK_SITE,
    targetProduct: { "@type": "SoftwareApplication", name: "Atai SDK", url: SDK_SITE },
  }
}

export function howToSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Install and call the Atai SDK",
    description: "Install @atai-group/sdk, set ATAI_API_KEY, and make your first Atai Runtime call.",
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        name: "Install the SDK",
        text: "Run npm install @atai-group/sdk in your project.",
        url: `${SDK_SITE}/#quickstart`,
      },
      {
        "@type": "HowToStep",
        name: "Set the runtime key",
        text: "Set ATAI_API_KEY to a project-scoped runtime key from your Atai account.",
      },
      {
        "@type": "HowToStep",
        name: "Call a namespace",
        text: "Create a client with Atai.fromEnv() and call a typed namespace such as atai.ai.chat().",
      },
    ],
  }
}

export function webPageSchema({
  name,
  description,
  url,
  dateModified = SDK_CONTENT_REVIEWED,
}: {
  name: string
  description: string
  url: string
  dateModified?: string
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    inLanguage: "en",
    dateModified,
    isPartOf: { "@type": "WebSite", name: "Atai SDK", url: SDK_SITE },
    about: { "@type": "SoftwareApplication", name: "Atai SDK", url: SDK_SITE },
  }
}

export function faqPageSchema(items: SdkFaq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function itemListSchema(items: { name: string; url: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}
