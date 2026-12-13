import {
  blogLink,
  developersLink,
  docsLink,
  faqLink,
  GITHUB_REPO_URL,
  playgroundLink,
  pricingLink,
  referenceLink,
  resourcesLink,
  runtimeDocsLink,
  securityPageLink,
} from "@/lib/sdk-links"

export type SdkIconName =
  | "sparkles"
  | "credit-card"
  | "bar-chart"
  | "mail"
  | "search"
  | "map-pin"
  | "bell"
  | "database"
  | "layers"
  | "calendar"
  | "globe"
  | "audio"
  | "key"
  | "shield"
  | "rotate"
  | "gauge"

export type SdkText = { title: string; body: string }
export type SdkFaq = { question: string; answer: string }
export type SdkSample = { title: string; language: "json" | "ts" | "text"; code: string }

export type SdkShot = {
  src: string
  width: number
  height: number
  alt: string
  title: string
  body: string
  featured?: boolean
}

export type SdkDashboard = {
  eyebrow: string
  title: string
  badge: string
  note: string
  shots: SdkShot[]
}

export type SdkFeature = {
  slug: string
  name: string
  shortName: string
  eyebrow: string
  tagline: string
  description: string
  namespace: string
  operations: string[]
  icon: SdkIconName
  codeTitle: string
  code: string
  benefits: SdkText[]
  useCases: SdkText[]
  phases: SdkText[]
  response: SdkSample
  faq: SdkFaq[]
  related: string[]
  alternative: string
  keywords: string[]
  dashboard?: SdkDashboard
}

export const SDK_PACKAGE = "@atai-group/sdk"
export const SDK_VERSION = "1.1.1"
export const SDK_INSTALL = `npm install ${SDK_PACKAGE}`
export const SDK_RUNTIME_URL = "https://atai.ink/api/runtime/v1"
export const SDK_CAPABILITY_COUNT = 12
export const SDK_RELEASES = [
  { version: "1.1.1", date: "2026-12-01" },
  { version: "1.1.0", date: "2026-11-30" },
  { version: "1.0.0", date: "2026-09-22" },
] as const
export const SDK_RELEASE_COUNT = SDK_RELEASES.length
export const SDK_LATEST_RELEASE = SDK_RELEASES[0]
export const SDK_CONTENT_REVIEWED = "2026-12-12"

export const SDK_TAGLINE = "One key. Every capability your app needs."
export const SDK_DESCRIPTION =
  "The official TypeScript SDK for the Atai Runtime API. AI, payments, analytics, email, search, maps, notifications, data, vectors, scheduling, scraping and voice behind one project-scoped key."

const SETUP = `import { Atai } from "@atai-group/sdk"
const atai = Atai.fromEnv() // reads ATAI_API_KEY`

export const SDK_QUICKSTART = `${SETUP}

const result = await atai.ai.chat({
  messages: [
    { role: "system", content: "You are concise." },
    { role: "user", content: "Summarize this order." },
  ],
  max_tokens: 300,
})

console.log(result.content)`

export const SDK_ENVELOPE = `curl -sS ${SDK_RUNTIME_URL} \\
  -H "Authorization: Bearer $ATAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"capability":"ai.text","operation":"chat","input":{"messages":[{"role":"user","content":"Hi"}]}}'`

export type SdkStat = { value: number; suffix?: string; label: string; detail?: string }

export const SDK_STATS: SdkStat[] = [
  { value: SDK_RELEASE_COUNT, label: "published releases", detail: `v${SDK_VERSION} latest` },
  { value: SDK_CAPABILITY_COUNT, label: "typed capabilities", detail: "one client" },
  { value: 0, label: "runtime dependencies", detail: "ESM-only" },
  { value: 1, label: "API key", detail: "project-scoped" },
]

export const SDK_PHASES: SdkText[] = [
  { title: "Prototype", body: "Call AI, search and data on day one. One install, one key, no provider accounts." },
  { title: "Integrate", body: "Typed namespaces and an edge-ready transport keep every call site small and predictable." },
  { title: "Launch", body: "Payments, email, notifications, maps and bookings are already behind the same key." },
  { title: "Grow", body: "Product analytics turns usage into funnels, retention, revenue and a clear next action." },
]

export const SDK_SECURITY: (SdkText & { icon: SdkIconName })[] = [
  {
    icon: "key",
    title: "The key never reaches the browser",
    body: "Runtime keys are server-side secrets. A publishable key is analytics-only and can call track, nothing else.",
  },
  {
    icon: "shield",
    title: "Scopes per key",
    body: "Restrict a key to exact capabilities. Anything outside its scope is rejected with 403 runtime_capability_not_allowed.",
  },
  {
    icon: "rotate",
    title: "Rotate and revoke",
    body: "Rotating issues a new secret and retires the old one immediately. Revoked and expired keys never authenticate again.",
  },
  {
    icon: "gauge",
    title: "One meter",
    body: "Every call is metered in Atai credits per request. No per-provider billing or rate limits to reconcile.",
  },
]

export const SDK_AUDIENCE: SdkText[] = [
  { title: "Founders", body: "Ship the first version with AI, payments and email working, without opening six vendor accounts." },
  { title: "Product teams", body: "Add a capability with one namespace call instead of a new integration, review and secret." },
  { title: "Agencies", body: "Reuse one client across every client project and keep the bill in a single credit meter." },
  { title: "AI builders", body: "Ground models with search, scraping and vectors, then act on the answer through the same key." },
]

export const SDK_COMPARISON: { label: string; stitched: string; atai: string }[] = [
  { label: "Providers", stitched: "Six accounts, six keys, six invoices", atai: "One Atai key and one credit meter" },
  { label: "Integration", stitched: "Six SDKs, six wire formats, six error shapes", atai: "One typed client and one response shape" },
  { label: "Billing", stitched: "Per-provider invoices and rate limits to reconcile", atai: "Every call metered in Atai credits" },
  { label: "Secrets", stitched: "Provider keys spread across the app and CI", atai: "Provider keys stay inside Atai" },
  { label: "Runtime", stitched: "Node-only SDKs with heavy dependency trees", atai: "ESM-only, zero dependencies, edge-ready" },
]

export const SDK_FAQ: SdkFaq[] = [
  {
    question: "What is the Atai SDK?",
    answer:
      "The official TypeScript client for the Atai Runtime API. One project-scoped key gives your app AI, data, payments, messaging, maps, scheduling and analytics.",
  },
  {
    question: "Do I need accounts with each provider?",
    answer:
      "No. Atai routes the providers internally. Your app speaks Atai capabilities, and provider accounts and keys stay inside Atai.",
  },
  {
    question: "How is usage billed?",
    answer:
      "Each Runtime call is metered in Atai credits. You top up credits in your Atai account; there is no per-provider invoice to reconcile.",
  },
  {
    question: "Does it run on the edge?",
    answer:
      "Yes. The SDK is ESM-only, has zero runtime dependencies, and runs on Node 18+, serverless, edge runtimes and browsers.",
  },
  {
    question: "Can I add it to an existing app?",
    answer: "Yes. Install the package, set ATAI_API_KEY, and call a namespace. There is no migration or new hosting requirement.",
  },
  {
    question: "Is there a key that is safe in the browser?",
    answer:
      "A publishable key (atai_<environment>_pk_<secret>) is analytics-only and can call track. Every other capability needs a server-side runtime key.",
  },
  {
    question: "Which capabilities are typed in the SDK?",
    answer:
      `The ${SDK_CAPABILITY_COUNT} namespaces on this site. Image, video, vision, speech and transcription are available through the Runtime API envelope, without a typed helper yet.`,
  },
  {
    question: "Where is the full API reference?",
    answer: "The complete reference is at atai.ink/sdk, and the product documentation is at atai.ink/docs.",
  },
]

export const SDK_RESOURCES: { label: string; href: string; description: string }[] = [
  { label: "Runtime API docs", href: runtimeDocsLink(), description: "The envelope, authentication, errors and limits." },
  { label: "SDK reference", href: referenceLink(), description: "Every namespace, operation and response type." },
  { label: "Resource library", href: resourcesLink(), description: "Playbooks, templates and walkthrough videos." },
  { label: "Blog", href: blogLink(), description: "Product notes, comparisons and engineering posts." },
  { label: "Playground", href: playgroundLink(), description: "Call every endpoint with your real key." },
  { label: "Pricing", href: pricingLink(), description: "Plans and Atai credit pricing." },
  { label: "GitHub", href: GITHUB_REPO_URL, description: "Source, issues and release history." },
  { label: "FAQ", href: faqLink(), description: "Keys, billing, runtimes and the reference." },
  { label: "Security", href: securityPageLink(), description: "Key handling, scopes, rotation and disclosure." },
]

export const SDK_NAV: { href: string; label: string }[] = [
  { href: "/features", label: "Features" },
  { href: docsLink(), label: "Docs" },
  { href: referenceLink("rest-endpoints"), label: "API reference" },
  { href: pricingLink(), label: "Pricing" },
  { href: blogLink(), label: "Blog" },
  { href: resourcesLink(), label: "Resources" },
  { href: developersLink(), label: "Developers" },
]

export const SDK_FEATURES: SdkFeature[] = [
  {
    slug: "ai",
    name: "AI text generation",
    shortName: "AI",
    eyebrow: "Chat, completion, embeddings",
    tagline: "Add intelligence to your app with one call.",
    description:
      "Chat, completions and embeddings through one typed namespace. Pick a model or use Atai's default, and never hold a model provider key in your app.",
    namespace: "atai.ai",
    operations: ["chat", "completion", "embed"],
    icon: "sparkles",
    codeTitle: "ai.ts",
    code: `${SETUP}

const result = await atai.ai.chat({
  model: "openai/gpt-5.2", // optional; Atai's default otherwise
  messages: [
    { role: "system", content: "You are concise." },
    { role: "user", content: "Summarize this order." },
  ],
  max_tokens: 300, // 1–1,000,000
  temperature: 0.4, // 0–2
  stop: ["###"],
  seed: 42,
})`,
    benefits: [
      { title: "One model interface", body: "The same request shape works across models, so switching is a one-line change." },
      { title: "No provider keys", body: "Model providers are routed inside Atai. Your app holds one runtime key." },
      { title: "Usage you can read", body: "Responses carry the finish reason and token usage for every call." },
    ],
    useCases: [
      { title: "In-app assistant", body: "Answer questions about orders, accounts and docs inside your product." },
      { title: "Content generation", body: "Draft descriptions, replies and summaries from your own data." },
      { title: "Classification", body: "Tag tickets, route leads and moderate input with a short prompt." },
    ],
    phases: [
      { title: "Connect", body: "Set ATAI_API_KEY and create the client with Atai.fromEnv()." },
      { title: "Call", body: "Send messages to atai.ai.chat with an optional model and limits." },
      { title: "Ship", body: "Read content and usage; every call is metered in Atai credits." },
    ],
    response: {
      title: "chat response",
      language: "json",
      code: `{
  "id": "chat_8f2c1a",
  "model": "openai/gpt-5.2",
  "content": "Two lattes, paid by card, ready for pickup at 9:40.",
  "finishReason": "stop",
  "usage": { "inputTokens": 42, "outputTokens": 14 }
}`,
    },
    faq: [
      { question: "Do I need my own model provider key?", answer: "No. Atai routes the model call and meters it in credits." },
      { question: "Which models can I call?", answer: "Pass an optional model id, for example openai/gpt-5.2. Without one, Atai uses its default." },
      { question: "Does it run on the edge?", answer: "Yes. The client has zero runtime dependencies and runs on edge runtimes." },
    ],
    related: ["vectors", "search", "voice"],
    alternative: "A model provider account, key and SDK",
    keywords: ["AI text API", "chat completion API", "embeddings API", "TypeScript AI SDK"],
  },
  {
    slug: "payments",
    name: "Payments and subscriptions",
    shortName: "Payments",
    eyebrow: "Checkout, subscriptions, payouts",
    tagline: "Take money without becoming a payments engineer.",
    description:
      "Create hosted checkout sessions and subscriptions, then read the payment and payout feed through the same runtime key.",
    namespace: "atai.payments",
    operations: ["createCheckout", "createSubscription", "listPayments", "listPayouts"],
    icon: "credit-card",
    codeTitle: "checkout.ts",
    code: `${SETUP}

const checkout = await atai.payments.createCheckout({
  items: [{ productId: "pdt_0NmxWCnTidDQjIl0YqkqV", quantity: 1 }],
  customerEmail: "customer@example.com",
  successUrl: "https://yourapp.com/success",
  idempotencyKey: \`checkout_\${order.id}\`,
  currency: "USD",
})

redirect(checkout.checkoutUrl)`,
    benefits: [
      { title: "Hosted checkout", body: "Send customers to a hosted checkout URL instead of building a card form." },
      { title: "Subscriptions", body: "Start recurring plans with the same namespace you use for one-time sales." },
      { title: "Payment and payout feed", body: "List payments and payouts to reconcile revenue inside your product." },
    ],
    useCases: [
      { title: "SaaS billing", body: "Charge for plans and seats with subscriptions." },
      { title: "One-time products", body: "Sell a course, template or download with a single checkout." },
      { title: "Revenue dashboards", body: "Show payments and payouts to operators without a finance export." },
    ],
    phases: [
      { title: "Price", body: "Reference your product ids and the quantity being bought." },
      { title: "Checkout", body: "Create a checkout with an idempotency key and redirect to its URL." },
      { title: "Reconcile", body: "Read listPayments and listPayouts to confirm what settled." },
    ],
    response: {
      title: "createCheckout response",
      language: "json",
      code: `{
  "checkoutId": "chk_41b7e9",
  "checkoutUrl": "https://checkout.example.com/chk_41b7e9",
  "status": "open"
}`,
    },
    faq: [
      { question: "Where do products come from?", answer: "Products are created in your payments dashboard and referenced by their product id." },
      { question: "Is idempotency supported?", answer: "Yes. Pass an idempotencyKey so a retried request never creates a second checkout." },
    ],
    related: ["email", "analytics", "notifications"],
    alternative: "A payments provider account, webhooks and a separate SDK",
    keywords: ["payments API", "checkout API", "subscription API", "payout API"],
  },
  {
    slug: "analytics",
    name: "Product analytics",
    shortName: "Analytics",
    eyebrow: "Events, funnels, retention",
    tagline: "Know what users actually do.",
    description:
      "Record page views, clicks, scroll depth, forms, events and conversions with a publishable key, identify users after login, then read summaries, funnels, retention, session timelines and raw rows from the server — no analytics vendor and no second query API.",
    namespace: "atai.analytics",
    operations: ["track", "identify", "summary", "funnel", "retention", "timeline", "query"],
    icon: "bar-chart",
    codeTitle: "analytics.ts",
    code: `${SETUP}

await atai.analytics.track({
  events: [
    { name: "signup", kind: "conversion", visitorId, userId: user.id, path: "/signup" },
  ],
  idempotencyKey: \`events_\${batchId}\`,
})

const funnel = await atai.analytics.funnel({
  windowDays: 7,
  steps: [
    { type: "page", value: "/" },
    { type: "page", value: "/pricing" },
    { type: "event", value: "signup" },
  ],
})

const summary = await atai.analytics.summary({ windowDays: 7 })`,
    benefits: [
      {
        title: "One event model",
        body: "Page views, clicks, scroll depth, forms, custom events and conversions share one shape, so a funnel can mix page steps and event steps.",
      },
      {
        title: "Answers without SQL",
        body: "summary, funnel, retention, timeline and query return the numbers a founder reads for any window from 1 to 90 days.",
      },
      {
        title: "Two keys, two jobs",
        body: "A publishable key records browser events and nothing else; reads and server events need the runtime key on your server.",
      },
    ],
    useCases: [
      {
        title: "Onboarding funnel",
        body: "Step from landing page to pricing to signup as page and event steps, then see where each session leaves.",
      },
      {
        title: "Retention analysis",
        body: "Compare day or week cohorts after a launch or a pricing change and see whether the same visitors return.",
      },
      {
        title: "Revenue attribution",
        body: "Attach revenue in major units to a conversion; totals stay per currency and are never summed across them.",
      },
    ],
    phases: [
      {
        title: "Track",
        body: "Install the snippet for page views, clicks, scroll and forms, then send events with visitorId and userId from your server.",
      },
      {
        title: "Understand",
        body: "Read summary, funnel, retention and timeline for a 1–90 day window, filtered by path, channel, device or country.",
      },
      {
        title: "Improve",
        body: "Change the flow, then compare the next window. A result marked sampled is a floor, not an exact count.",
      },
    ],
    response: {
      title: "summary response (abridged)",
      language: "json",
      code: `{
  "sessions": 1284,
  "pageViews": 4210,
  "bounceRate": 0.38,
  "medianSessionMs": 94000
}`,
    },
    faq: [
      {
        question: "Can I track from the browser?",
        answer:
          "Yes. The publishable key records page views, route changes, clicks, time on page, scroll depth, forms and the events you call with window.ataiAnalytics.track. It is write-only: summary, funnel, retention, timeline and query need the server-side runtime key.",
      },
      {
        question: "How far back can I read?",
        answer:
          "windowDays is 1–90 and events are kept for 90 days. A funnel needs at least two steps; retention needs visitors returning in a later day or week.",
      },
      {
        question: "Can I drill into a segment?",
        answer:
          "Funnel, retention, timeline and query accept the same filters: path, event, device, channel, country, referrerHost, userId, visitorId and sessionId.",
      },
      {
        question: "Is revenue summed across currencies?",
        answer: "Never. Revenue is reported per currency, and a conversion sent without revenue is not counted as revenue.",
      },
      {
        question: "What does sampled mean?",
        answer:
          "sampled: true marks a capped read, so the number is a floor rather than an exact count. Widen the window or narrow the filters to read the full set.",
      },
    ],
    related: ["payments", "database", "ai"],
    alternative: "An analytics vendor, a tracking snippet and a separate query API",
    keywords: ["product analytics API", "funnel API", "retention API", "event tracking API"],
    dashboard: {
      eyebrow: "Inside the product",
      title: "The dashboard your events land in",
      badge: "Sample data",
      note: "Screenshots provided by one of our first users as a way of appreciating Atai. Figures are sample data; your dashboard shows your own traffic.",
      shots: [
        {
          src: "/analytics/at-a-glance.webp",
          width: 1400,
          height: 714,
          title: "At a glance",
          alt: "Atai Analytics summary cards for visits, visitors, page views and converted rate, then median visit, leave after one page, pages per visit and revenue, each with its change against the previous period.",
          body: "The selected window next to the 30 days before it: visits, visitors, page views, conversion, median visit, bounce, pages per visit and revenue.",
          featured: true,
        },
        {
          src: "/analytics/traffic-over-time.webp",
          width: 1400,
          height: 731,
          title: "Traffic over time",
          alt: "Atai Analytics daily bars for page views, visits and visitors, with a donut of sessions by channel and the top referral.",
          body: "Page views, visits and visitors per day, plus the channel and referral each session arrived from.",
          featured: true,
        },
        {
          src: "/analytics/where-they-are.webp",
          width: 1400,
          height: 713,
          title: "Where they are",
          alt: "Atai Analytics world map of located visitors with a ranked list of top countries by share of visits.",
          body: "Visits by country on a globe, ranked by share, so you can see which markets actually land.",
        },
        {
          src: "/analytics/engagement-detail.webp",
          width: 1400,
          height: 731,
          title: "Engagement detail",
          alt: "Atai Analytics engagement panel with an intent gauge, scroll depth by page and the share of sessions reaching deep scroll.",
          body: "How far people read, which forms they finish, where they get stuck, and the zones they press most.",
        },
      ],
    },
  },
  {
    slug: "email",
    name: "Transactional email",
    shortName: "Email",
    eyebrow: "Receipts, resets, digests",
    tagline: "Reach users the moment it matters.",
    description:
      "Send receipts, password resets and digests with text and HTML bodies and a reply-to address, without adding an email vendor.",
    namespace: "atai.email",
    operations: ["send"],
    icon: "mail",
    codeTitle: "email.ts",
    code: `${SETUP}

await atai.email.send({
  to: ["customer@example.com"],
  subject: "Your receipt",
  text: "Thanks for your purchase!",
  html: "<p>Thanks for your purchase!</p>",
  replyTo: "support@yourapp.com",
})`,
    benefits: [
      { title: "Text and HTML", body: "Send a plain-text body, an HTML body, or both in one call." },
      { title: "Reply-to support", body: "Route replies to your support inbox with replyTo." },
      { title: "No email vendor", body: "Delivery is handled inside Atai and billed in credits." },
    ],
    useCases: [
      { title: "Receipts", body: "Confirm a payment right after checkout succeeds." },
      { title: "Account email", body: "Send password resets, invites and verification links." },
      { title: "Digests", body: "Summarize activity for a user on a schedule." },
    ],
    phases: [
      { title: "Compose", body: "Write the subject and a text or HTML body." },
      { title: "Send", body: "Call atai.email.send with one or more recipients." },
      { title: "Track", body: "Keep the returned id with the order or account it belongs to." },
    ],
    response: { title: "send response", language: "json", code: `{
  "id": "eml_7d03fa"
}` },
    faq: [
      { question: "Can I send HTML?", answer: "Yes. Pass html, text, or both." },
      { question: "Can replies go to my support inbox?", answer: "Yes. Set replyTo to the address that should receive replies." },
    ],
    related: ["notifications", "payments", "calendar"],
    alternative: "An email provider account, domain setup and SDK",
    keywords: ["transactional email API", "send email API", "receipt email API"],
  },
  {
    slug: "search",
    name: "Web search",
    shortName: "Search",
    eyebrow: "Live results from the open web",
    tagline: "Give your app the live web.",
    description: "Search the open web and get ranked results with titles, URLs and descriptions, ready to show or to ground a model.",
    namespace: "atai.search",
    operations: ["web"],
    icon: "search",
    codeTitle: "search.ts",
    code: `${SETUP}

const found = await atai.search.web({
  query: "best coffee in Kampala",
  limit: 5,
})`,
    benefits: [
      { title: "Live results", body: "Answer questions with what the web says today, not a training cutoff." },
      { title: "Ranked and clean", body: "Each result carries a title, a URL and an optional description." },
      { title: "One meter", body: "Searches are billed in the same credits as every other call." },
    ],
    useCases: [
      { title: "Research assistant", body: "Find sources before a model writes an answer." },
      { title: "Grounded answers", body: "Pass results to atai.ai.chat to cite real pages." },
      { title: "Market monitoring", body: "Watch for new pages about a product or topic." },
    ],
    phases: [
      { title: "Query", body: "Send a query and a result limit." },
      { title: "Read", body: "Use titles, URLs and descriptions, or scrape the best match." },
      { title: "Ground", body: "Hand the results to a model as context." },
    ],
    response: {
      title: "web response",
      language: "json",
      code: `{
  "results": [
    {
      "title": "The best coffee shops in Kampala",
      "url": "https://example.com/kampala-coffee",
      "description": "A local guide to cafes worth the walk."
    }
  ],
  "creditsUsed": 1
}`,
    },
    faq: [
      { question: "How many results can I ask for?", answer: "Set limit on each request; the reference lists the current maximum." },
      { question: "Can I read the full page?", answer: "Yes. Pass a result URL to atai.web.scrape to get clean Markdown." },
    ],
    related: ["scrape", "ai", "vectors"],
    alternative: "A search API account and key",
    keywords: ["web search API", "search API for AI", "RAG search API"],
  },
  {
    slug: "maps",
    name: "Maps and geocoding",
    shortName: "Maps",
    eyebrow: "Addresses and coordinates",
    tagline: "Put places in your product.",
    description: "Turn an address into coordinates and coordinates back into an address, with place metadata for every match.",
    namespace: "atai.maps",
    operations: ["geocode", "reverseGeocode"],
    icon: "map-pin",
    codeTitle: "maps.ts",
    code: `${SETUP}

const places = await atai.maps.geocode({ query: "Kampala", limit: 5 })

const address = await atai.maps.reverseGeocode({
  longitude: 32.58,
  latitude: 0.34,
})`,
    benefits: [
      { title: "Both directions", body: "Geocode a search and reverse-geocode a pin with one namespace." },
      { title: "Place metadata", body: "Results include formatted addresses and place details." },
      { title: "No maps vendor key", body: "The maps provider key stays inside Atai." },
    ],
    useCases: [
      { title: "Local marketplace", body: "Place listings on a map from typed addresses." },
      { title: "Delivery", body: "Validate a drop-off address before an order is accepted." },
      { title: "Check-ins", body: "Turn device coordinates into a readable place name." },
    ],
    phases: [
      { title: "Locate", body: "Geocode the address a user types." },
      { title: "Confirm", body: "Show the formatted address so the user can pick the right match." },
      { title: "Store", body: "Save coordinates with the record for later lookups." },
    ],
    response: {
      title: "geocode response",
      language: "text",
      code: "Up to `limit` matches, each with coordinates, a formatted address and place metadata.",
    },
    faq: [
      { question: "Can I limit the number of matches?", answer: "Yes. Pass limit to geocode." },
      { question: "Which order are coordinates in?", answer: "reverseGeocode takes named longitude and latitude fields, so order never matters." },
    ],
    related: ["calendar", "database", "notifications"],
    alternative: "A maps provider account, key and SDK",
    keywords: ["geocoding API", "reverse geocoding API", "address lookup API"],
  },
  {
    slug: "notifications",
    name: "Realtime notifications",
    shortName: "Notifications",
    eyebrow: "Channels and live updates",
    tagline: "Tell users the moment something changes.",
    description: "Broadcast a title and a body on a named channel to every subscribed app client, without running a websocket service.",
    namespace: "atai.notifications",
    operations: ["send"],
    icon: "bell",
    codeTitle: "notify.ts",
    code: `${SETUP}

await atai.notifications.send({
  channel: "orders",
  title: "New order",
  body: "Table 4 ordered.",
})`,
    benefits: [
      { title: "Named channels", body: "Group updates by channel, such as orders or support." },
      { title: "No socket server", body: "Atai broadcasts to subscribed clients; you send one call." },
      { title: "Same key", body: "Notifications use the runtime key you already have." },
    ],
    useCases: [
      { title: "Live orders", body: "Alert staff the moment a new order arrives." },
      { title: "Status updates", body: "Tell a customer their booking or delivery changed." },
      { title: "Team alerts", body: "Ping operators when a job fails or a threshold is crossed." },
    ],
    phases: [
      { title: "Choose a channel", body: "Name the channel your clients subscribe to." },
      { title: "Send", body: "Call atai.notifications.send with a title and a body." },
      { title: "Deliver", body: "Subscribed app clients receive the broadcast." },
    ],
    response: {
      title: "send result",
      language: "text",
      code: "A broadcast to every app client subscribed to the channel.",
    },
    faq: [
      { question: "Do I run a websocket server?", answer: "No. Atai broadcasts to subscribed app clients." },
      { question: "Can I pair it with email?", answer: "Yes. Send the notification and an email from the same handler with the same key." },
    ],
    related: ["email", "payments", "calendar"],
    alternative: "A realtime messaging service and its client library",
    keywords: ["realtime notifications API", "push notification API", "pub sub API"],
  },
  {
    slug: "database",
    name: "The app database",
    shortName: "Database",
    eyebrow: "Records without a database vendor",
    tagline: "Store and query records with one call.",
    description: "Query, create, edit and delete app records with filters, sorting and pagination, all through the runtime key.",
    namespace: "atai.db",
    operations: ["query", "create", "edit", "delete"],
    icon: "database",
    codeTitle: "orders.ts",
    code: `${SETUP}

const { records, total } = await atai.db.query({
  tableName: "orders",
  filter: { status: "paid" },
  sortBy: "createdAt",
  sortDirection: "desc",
  limit: 20,
  skip: 0,
})

const created = await atai.db.create({
  tableName: "orders",
  data: { item: "Latte", qty: 2 },
})`,
    benefits: [
      { title: "Full CRUD", body: "Query, create, edit and delete with four operations." },
      { title: "Filter, sort, paginate", body: "Every query takes a filter, a sort and limit/skip." },
      { title: "No database vendor", body: "No connection strings, pools or migrations to run." },
    ],
    useCases: [
      { title: "Orders and bookings", body: "Store what customers buy and reserve." },
      { title: "Admin views", body: "List, sort and page through records for operators." },
      { title: "Prototypes", body: "Persist real data on day one, before you choose a stack." },
    ],
    phases: [
      { title: "Create", body: "Write a record into a named table." },
      { title: "Query", body: "Filter, sort and page through records." },
      { title: "Update", body: "Edit or delete a record by id." },
    ],
    response: {
      title: "query response",
      language: "json",
      code: `{
  "records": [
    { "id": "rec_19a", "item": "Latte", "qty": 2, "status": "paid" }
  ],
  "total": 1
}`,
    },
    faq: [
      { question: "Can I filter and paginate?", answer: "Yes. Use filter, sortBy, sortDirection, limit and skip." },
      { question: "How do I update a record?", answer: "Call atai.db.edit with the tableName, recordId and the fields to change." },
    ],
    related: ["vectors", "analytics", "payments"],
    alternative: "A hosted database, a driver and connection management",
    keywords: ["app database API", "backend as a service", "CRUD API"],
  },
  {
    slug: "vectors",
    name: "Semantic search and RAG",
    shortName: "Vectors",
    eyebrow: "Embeddings and nearest matches",
    tagline: "Search your content by meaning.",
    description: "Upsert embeddings with metadata, search for the nearest matches and delete by id, the storage layer behind semantic search and RAG.",
    namespace: "atai.vectors",
    operations: ["upsert", "search", "delete"],
    icon: "layers",
    codeTitle: "rag.ts",
    code: `${SETUP}

await atai.vectors.upsert({
  vectors: [{ id: "doc-1", values: embedding, metadata: { page: 1 } }],
})

const hits = await atai.vectors.search({ vector: embedding, topK: 5 })`,
    benefits: [
      { title: "Semantic search", body: "Find content by meaning, not exact keywords." },
      { title: "Metadata on every vector", body: "Store page numbers, ids or tags with each embedding." },
      { title: "No vector database vendor", body: "Storage and search run behind the same key." },
    ],
    useCases: [
      { title: "RAG over your docs", body: "Retrieve the right passages before a model answers." },
      { title: "Recommendations", body: "Suggest similar products, posts or tickets." },
      { title: "Duplicate detection", body: "Flag near-identical content before it is published." },
    ],
    phases: [
      { title: "Embed", body: "Create embeddings for your content." },
      { title: "Upsert", body: "Store each vector with an id and metadata." },
      { title: "Retrieve", body: "Search with a query vector and use the topK matches." },
    ],
    response: {
      title: "search response",
      language: "text",
      code: "The topK nearest matches, each with its id, score and metadata.",
    },
    faq: [
      { question: "Do I bring my own embeddings?", answer: "Yes. You pass the vector values; Atai stores and searches them." },
      { question: "Can I remove a document?", answer: "Yes. Call atai.vectors.delete with the ids to remove." },
    ],
    related: ["ai", "database", "search"],
    alternative: "A vector database account, index setup and client",
    keywords: ["vector database API", "semantic search API", "RAG vector store"],
  },
  {
    slug: "calendar",
    name: "Bookings and scheduling",
    shortName: "Calendar",
    eyebrow: "Bookings with attendees",
    tagline: "Put appointments in your product.",
    description: "List upcoming bookings and create new ones with an attendee and their time zone, the scheduling layer most apps build twice.",
    namespace: "atai.calendar",
    operations: ["listBookings", "createBooking"],
    icon: "calendar",
    codeTitle: "booking.ts",
    code: `${SETUP}

const bookings = await atai.calendar.listBookings({
  limit: 10,
  status: "upcoming",
})

await atai.calendar.createBooking({
  start: "2026-10-02T09:00:00Z",
  attendee: { name: "Ada Lovelace", email: "ada@example.com", timeZone: "Europe/London" },
})`,
    benefits: [
      { title: "Bookings built in", body: "Create and list bookings without a scheduling vendor." },
      { title: "Time zones", body: "Each attendee carries their own time zone." },
      { title: "Status filters", body: "List upcoming bookings, or filter by status." },
    ],
    useCases: [
      { title: "Service booking", body: "Let customers book a class, a table or a consultation." },
      { title: "Staff schedules", body: "Show the day's upcoming bookings to the team." },
      { title: "Reminders", body: "Pair a booking with an email or a notification." },
    ],
    phases: [
      { title: "Offer", body: "Show the times you accept." },
      { title: "Book", body: "Create the booking with the attendee's details." },
      { title: "Confirm", body: "List upcoming bookings and send a confirmation." },
    ],
    response: {
      title: "createBooking result",
      language: "text",
      code: "The created booking. listBookings returns the matching upcoming bookings.",
    },
    faq: [
      { question: "Can a booking carry an attendee time zone?", answer: "Yes. Set attendee.timeZone, for example Europe/London." },
      { question: "Can I list only upcoming bookings?", answer: "Yes. Pass status: \"upcoming\" to listBookings." },
    ],
    related: ["email", "notifications", "maps"],
    alternative: "A scheduling product, its embed and its API",
    keywords: ["booking API", "scheduling API", "calendar API"],
  },
  {
    slug: "scrape",
    name: "Web scraping",
    shortName: "Scrape",
    eyebrow: "Any public page to Markdown",
    tagline: "Turn any public page into clean Markdown.",
    description: "Fetch a public URL and get its title, readable Markdown and links, with a flag when the content was truncated.",
    namespace: "atai.web",
    operations: ["scrape"],
    icon: "globe",
    codeTitle: "scrape.ts",
    code: `${SETUP}

const page = await atai.web.scrape({ url: "https://example.com" })

console.log(page.title, page.markdown)`,
    benefits: [
      { title: "Clean Markdown", body: "Readable content without navigation, ads or scripts." },
      { title: "Links included", body: "Get the page's links to crawl a little further." },
      { title: "Truncation flag", body: "Know when a long page was cut before you rely on it." },
    ],
    useCases: [
      { title: "Model context", body: "Give a model the full text of a page it should read." },
      { title: "Import flows", body: "Pull a product or profile page into a form." },
      { title: "Change monitoring", body: "Compare a page's Markdown over time." },
    ],
    phases: [
      { title: "Find", body: "Pick a URL, or take one from atai.search.web." },
      { title: "Scrape", body: "Call atai.web.scrape with the URL." },
      { title: "Use", body: "Store the Markdown or pass it to a model." },
    ],
    response: {
      title: "scrape response",
      language: "json",
      code: `{
  "url": "https://example.com",
  "title": "Example Domain",
  "markdown": "# Example Domain\\n\\nThis domain is for use in examples.",
  "links": ["https://www.iana.org/domains/example"],
  "truncated": false,
  "creditsUsed": 1
}`,
    },
    faq: [
      { question: "Can I scrape any URL?", answer: "Public URLs only. Pages behind a login are not fetched." },
      { question: "Does it return links?", answer: "Yes, as a links array when the page has them." },
    ],
    related: ["search", "ai", "vectors"],
    alternative: "A scraping service, headless browsers and an HTML-to-Markdown step",
    keywords: ["web scraping API", "URL to markdown API", "scrape API"],
  },
  {
    slug: "voice",
    name: "Text to speech",
    shortName: "Voice",
    eyebrow: "Natural speech from text",
    tagline: "Give your app a voice.",
    description: "Synthesize speech from text and get base64 audio with its MIME type, plus a helper that turns it into a playable data URL.",
    namespace: "atai.voice",
    operations: ["synthesize"],
    icon: "audio",
    codeTitle: "voice.ts",
    code: `${SETUP}

const speech = await atai.voice.synthesize({ text: "Hello!" })

const src = atai.voice.toDataUrl(speech) // "data:audio/mpeg;base64,…"`,
    benefits: [
      { title: "Playable output", body: "toDataUrl turns the result into a source for an audio element." },
      { title: "Voice choice", body: "Pass an optional voiceId, or use the default voice." },
      { title: "Usage reported", body: "Each result includes the character count that was synthesized." },
    ],
    useCases: [
      { title: "Accessibility", body: "Read articles and messages aloud." },
      { title: "Voice replies", body: "Speak an assistant's answer after atai.ai.chat." },
      { title: "Audio content", body: "Turn short scripts into narration." },
    ],
    phases: [
      { title: "Write", body: "Prepare the text to speak." },
      { title: "Synthesize", body: "Call atai.voice.synthesize with an optional voiceId." },
      { title: "Play", body: "Convert with toDataUrl and play it in an audio element." },
    ],
    response: {
      title: "synthesize response",
      language: "json",
      code: `{
  "audioBase64": "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4…",
  "mimeType": "audio/mpeg",
  "voiceId": "default",
  "modelId": "tts-default",
  "characters": 6
}`,
    },
    faq: [
      { question: "Can I choose the voice?", answer: "Yes. Pass voiceId; without it, the default voice is used." },
      { question: "How do I play the audio?", answer: "Call atai.voice.toDataUrl(speech) and use it as an audio src." },
    ],
    related: ["ai", "notifications", "email"],
    alternative: "A speech provider account, key and SDK",
    keywords: ["text to speech API", "TTS API", "voice API"],
  },
]

export function getSdkFeature(slug: string): SdkFeature | undefined {
  return SDK_FEATURES.find((feature) => feature.slug === slug)
}

export function sdkFeatureSlugs(): string[] {
  return SDK_FEATURES.map((feature) => feature.slug)
}

export function relatedFeatures(feature: SdkFeature): SdkFeature[] {
  return feature.related.map(getSdkFeature).filter((item): item is SdkFeature => Boolean(item))
}
