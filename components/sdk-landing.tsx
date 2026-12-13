import { AnalyticsShowcase } from "@/components/landing/analytics-showcase"
import { Capabilities } from "@/components/landing/capabilities"
import { DashboardStrip } from "@/components/landing/dashboard-strip"
import { Hero } from "@/components/landing/hero"
import { NamespaceMarquee } from "@/components/landing/marquee"
import { Quickstart } from "@/components/landing/quickstart"
import { Resources } from "@/components/landing/resources"
import { Audience, Security } from "@/components/landing/security-audience"
import { ReleaseBand, Stats } from "@/components/landing/stats"
import { Phases, WhyOneKey } from "@/components/landing/why-and-phases"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { CtaBand } from "@/components/shared/cta-band"
import { FaqList } from "@/components/shared/faq-list"
import { Section, SectionHeading } from "@/components/shared/primitives"
import { FadeIn } from "@/components/sdk-ui"
import { SDK_FAQ } from "@/lib/sdk-content"
import { blogLink, docsLink, registerLink } from "@/lib/sdk-links"

export function SdkLanding() {
  return (
    <>
      <SdkSiteHeader activePage="/" />
      <main id="main-content" className="relative">
        <Hero />
        <NamespaceMarquee />
        <Stats />
        <ReleaseBand />
        <Quickstart />
        <Capabilities />
        <WhyOneKey />
        <Phases />
        <AnalyticsShowcase />
        <DashboardStrip />
        <Security />
        <Audience />
        <Resources />
        <Section id="faq" labelledBy="faq-title">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-start">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title={
                <>
                  Questions, <i className="font-light">answered</i>
                </>
              }
            />
            <FadeIn>
              <FaqList items={SDK_FAQ} />
            </FadeIn>
          </div>
        </Section>
        <CtaBand
          title={
            <>
              Build the whole app with <i className="font-light">one</i> key
            </>
          }
          lead="Create a free Atai account, copy your runtime key and make your first call in minutes."
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
          tertiary={{ label: "Read the blog", href: blogLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}
