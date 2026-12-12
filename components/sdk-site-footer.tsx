import Link from "next/link"
import { SdkBrandLogo } from "@/components/sdk-brand-logo"
import { SmartLink } from "@/components/shared/primitives"
import { SDK_PACKAGE, SDK_VERSION } from "@/lib/sdk-content"
import {
  GITHUB_REPO_URL,
  NPM_PACKAGE_URL,
  blogLink,
  changelogLink,
  developersLink,
  docsLink,
  faqLink,
  featuresLink,
  llmsLink,
  platformLink,
  playgroundLink,
  pricingLink,
  referenceLink,
  resourcesLink,
  securityPageLink,
} from "@/lib/sdk-links"

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "SDK",
    links: [
      { label: "Features", href: featuresLink() },
      { label: "API reference", href: referenceLink("rest-endpoints") },
      { label: "Docs", href: docsLink() },
      { label: "Playground", href: playgroundLink() },
      { label: "npm package", href: NPM_PACKAGE_URL },
      { label: "GitHub", href: GITHUB_REPO_URL },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Quickstart", href: referenceLink("quickstart") },
      { label: "Capabilities", href: referenceLink("capabilities") },
      { label: "Limits", href: referenceLink("limits") },
      { label: "Security", href: referenceLink("security") },
      { label: "FAQ", href: faqLink() },
      { label: "Changelog", href: changelogLink() },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: platformLink("/about") },
      { label: "Security model", href: securityPageLink() },
      { label: "Blog", href: blogLink() },
      { label: "Resources", href: resourcesLink() },
      { label: "Pricing", href: pricingLink() },
      { label: "Developers", href: developersLink() },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: platformLink("/privacy") },
      { label: "Terms", href: platformLink("/terms") },
      { label: "Refund policy", href: platformLink("/refund-policy") },
      { label: "Database terms", href: platformLink("/database-terms") },
    ],
  },
]

export function SdkSiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background/90">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.2fr_2fr]">
        <div className="flex flex-col gap-5">
          <Link href="/" aria-label="Atai SDK home" className="self-start">
            <SdkBrandLogo />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            The official TypeScript client for the Atai Runtime API. One key, one meter, every capability.
          </p>
          <code className="self-start border border-border px-2 py-1 text-xs text-muted-foreground">
            {SDK_PACKAGE}@{SDK_VERSION}
          </code>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h2 className="text-xs uppercase tracking-widest text-foreground">{column.title}</h2>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="container flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{`© ${new Date().getFullYear()} Atai. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={llmsLink()} className="uppercase transition-colors hover:text-foreground">
              llms.txt
            </a>
            <a href="mailto:security@atai.ink" className="transition-colors hover:text-foreground">
              security@atai.ink
            </a>
            <a href={platformLink("/")} className="uppercase transition-colors hover:text-foreground">
              atai.ink
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
