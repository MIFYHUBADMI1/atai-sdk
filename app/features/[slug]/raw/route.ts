import { getSdkFeature, sdkFeatureSlugs } from "@/lib/sdk-content"
import { SDK_SITE, docsLink, referenceLink, registerLink } from "@/lib/sdk-links"

export const dynamic = "force-static"

export function generateStaticParams() {
  return sdkFeatureSlugs().map((slug) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feature = getSdkFeature(slug)
  if (!feature) return new Response("Not found", { status: 404 })

  const related = feature.related
    .map((relatedSlug) => getSdkFeature(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .map((item) => `- [${item.name}](${SDK_SITE}/features/${item.slug})`)

  const markdown = [
    `# ${feature.name}`,
    "",
    `> ${feature.tagline}`,
    "",
    feature.description,
    "",
    `- Namespace: \`${feature.namespace}\``,
    `- Operations: ${feature.operations.map((operation) => `\`${operation}\``).join(", ")}`,
    `- Page: ${SDK_SITE}/features/${feature.slug}`,
    `- Reference: ${referenceLink("capabilities")}`,
    `- Docs: ${docsLink()}`,
    "",
    "## Code",
    "",
    "```ts",
    feature.code,
    "```",
    "",
    "## What you get",
    "",
    ...feature.benefits.map((item) => `### ${item.title}\n\n${item.body}`),
    "",
    "## How it works",
    "",
    ...feature.phases.map((item, index) => `${index + 1}. **${item.title}** — ${item.body}`),
    "",
    "## Where teams use it",
    "",
    ...feature.useCases.map((item) => `### ${item.title}\n\n${item.body}`),
    "",
    "## Sample response",
    "",
    `\`\`\`${feature.response.language}`,
    feature.response.code,
    "```",
    "",
    "## FAQ",
    "",
    ...feature.faq.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Related features",
    "",
    ...related,
    "",
    "## Start",
    "",
    `Create a free account at ${registerLink()} and call \`${feature.namespace}\` with your runtime key.`,
    "",
  ].join("\n")

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "noindex",
    },
  })
}
