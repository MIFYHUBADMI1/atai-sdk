<div align="center">

<img src="public/og-image.png" alt="Atai SDK — one key, every capability" width="100%" />

# Atai SDK site

**The marketing site for [`@atai-group/sdk`](https://www.npmjs.com/package/@atai-group/sdk) — the TypeScript SDK for the Atai Runtime API.**

One project-scoped key for AI, payments, analytics, email, search, maps, notifications, data, vectors, scheduling, scraping and voice.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

[Live site](https://sdk.atai.ink) · [npm](https://www.npmjs.com/package/@atai-group/sdk) · [Docs](https://atai.ink/docs) · [API reference](https://atai.ink/sdk)

</div>

---

## Overview

This repository is the standalone marketing site for the Atai SDK. It is a self-contained Next.js 16 App Router project: it imports nothing from the flagship `atai.ink` app, and every platform link is an absolute `https://atai.ink/...` URL. Only the SDK pages (`/features`, `/features/<slug>`, `/faq`, `/security`, `/changelog` and the raw Markdown alternate) are site-relative.

The site ships:

- A landing page with hero, quickstart, capability grid, comparison, analytics showcase, security notes, FAQ and calls to action.
- A features index and one statically generated page per capability.
- Trust pages: `/faq`, `/security` and `/changelog`, plus a custom 404 and error boundary.
- Machine-readable alternates: a Markdown version of every feature (`/features/<slug>/raw`) and a per-feature Open Graph image.
- SEO infrastructure: canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, a web app manifest, JSON-LD structured data, and LLM-friendly `llms.txt` / `llms-full.txt` files.
- A single animated particle background mounted once in the root layout, so it persists across client navigations.

The site deploys to Vercel with no required secrets. Optional environment variables are documented in `.env.example`.

## Highlights

| | |
| --- | --- |
| **One key, twelve capabilities** | AI, payments, analytics, email, search, maps, notifications, database, vectors, calendar, scraping and voice behind one runtime key. |
| **Typed and dependency-free** | The SDK is ESM-only with zero runtime dependencies and runs on Node 18+, serverless, edge and browsers. |
| **Content-driven pages** | Every feature page is generated from a single typed catalog in `lib/sdk-content.ts`. |
| **SEO complete** | Canonical metadata, Open Graph image, sitemap, robots, manifest, JSON-LD and `llms.txt` out of the box. |
| **Portable** | Can run standalone on `sdk.atai.ink` or be mounted under a path inside the flagship app. |
| **Tested** | Catalog, landing, feature, sitemap and portability tests run with Vitest. |

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, React Server Components) |
| UI runtime | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) primitives |
| Animation / 3D | [three.js](https://threejs.org), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei) |
| Icons | [lucide-react](https://lucide.dev) |
| Analytics | [Atai product analytics](https://atai.ink/sdk#capabilities) — browser snippet + `@atai-group/sdk` health probe |
| Tests | [Vitest](https://vitest.dev) |
| Package manager | [pnpm](https://pnpm.io) (lockfile committed) |

## Getting started

### Prerequisites

- Node.js 20.9 or newer (required by Next.js 16)
- pnpm 9+ (`corepack enable` is the simplest way to get it)

### Install and run

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

No `.env` file is required. The canonical origin defaults to `https://sdk.atai.ink`.

### Build and run production locally

```bash
pnpm build
pnpm start
```

### Quality gates

```bash
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint .
pnpm test         # vitest run
pnpm build        # production build
```

Run all of them before opening a pull request.

## Project structure

```text
atai-sdk/
├── app/
│   ├── api/health/route.ts    # /api/health — Atai runtime health probe
│   ├── favicon.ico            # browser favicon
│   ├── globals.css            # Tailwind entry + design tokens + fonts
│   ├── layout.tsx             # root layout, metadata, JSON-LD, background
│   ├── manifest.ts            # /manifest.webmanifest
│   ├── page.tsx               # /
│   ├── robots.ts              # /robots.txt
│   ├── sitemap.ts             # /sitemap.xml
│   └── features/
│       ├── page.tsx           # /features
│       └── [slug]/page.tsx    # /features/<slug> (static, dynamicParams = false)
├── components/
│   ├── analytics/             # Atai Analytics snippet and click events
│   ├── landing/               # landing-page sections
│   ├── shared/                # reusable primitives (section, card, FAQ, CTA)
│   ├── gl/                    # three.js particle background
│   ├── sdk-landing.tsx        # composes the landing page
│   ├── sdk-feature.tsx        # feature detail template
│   ├── sdk-features-index.tsx # feature index template
│   ├── sdk-site-header.tsx    # site header
│   └── sdk-site-footer.tsx    # site footer
├── lib/
│   ├── analytics.ts           # browser event helpers (SSR-safe)
│   ├── atai.ts                # lazy Atai server client
│   ├── csp.ts                 # Content-Security-Policy builder
│   ├── sdk-content.ts         # all copy, the feature catalog, FAQ, stats
│   ├── sdk-links.ts           # every internal and platform URL
│   ├── structured-data.ts     # schema.org JSON-LD builders
│   └── utils.ts               # class-name helper
├── public/
│   ├── analytics/             # dashboard screenshots (WebP, sample data)
│   ├── llms.txt               # LLM-friendly site index
│   ├── llms-full.txt          # expanded content for LLM ingestion
│   ├── humans.txt             # team and site credits
│   ├── browserconfig.xml      # Microsoft tile configuration
│   ├── og-image.png           # 1200×630 social card
│   ├── favicon.png            # 512×512 raster icon (source for every size)
│   ├── favicon.ico            # multi-size fallback for /favicon.ico
│   ├── icon-32x32.png         # 32×32 tab icon
│   ├── icon-192.png           # 192×192 PWA icon
│   ├── icon-maskable-512.png  # 512×512 maskable PWA icon
│   ├── apple-icon.png         # 180×180 Apple touch icon
│   └── .well-known/
│       └── security.txt       # security contact (RFC 9116)
└── styles/                    # shared CSS tokens
```

## Routes

| Route | Source | Rendering |
| --- | --- | --- |
| `/` | `app/page.tsx` → `components/sdk-landing.tsx` | Static |
| `/features` | `app/features/page.tsx` → `components/sdk-features-index.tsx` | Static |
| `/features/<slug>` | `app/features/[slug]/page.tsx` → `components/sdk-feature.tsx` | Static (`dynamicParams = false`) |
| `/faq` | `app/faq/page.tsx` | Static |
| `/security` | `app/security/page.tsx` | Static |
| `/changelog` | `app/changelog/page.tsx` | Static |
| `/features/<slug>/raw` | `app/features/[slug]/raw/route.ts` | Static Markdown alternate |
| `/features/<slug>/opengraph-image` | `app/features/[slug]/opengraph-image.tsx` | Generated OG image |
| `/api/health` | `app/api/health/route.ts` | Dynamic — Atai runtime health probe |
| `/sitemap.xml` | `app/sitemap.ts` | Static |
| `/robots.txt` | `app/robots.ts` | Static |
| `/manifest.webmanifest` | `app/manifest.ts` | Static |
| `/llms.txt`, `/llms-full.txt` | `public/` | Static file |
| `/.well-known/security.txt` | `public/` | Static file |

## Editing content

All copy lives in `lib/sdk-content.ts`; all URLs live in `lib/sdk-links.ts`. Components read from those modules, so you rarely edit a page directly.

### Add a feature page

1. Add one `SdkFeature` object to the `SDK_FEATURES` array in `lib/sdk-content.ts`.
2. Fill in `slug`, `name`, `tagline`, `description`, `namespace`, `operations`, `code`, `benefits`, `useCases`, `faq`, `related` and `keywords`.
3. That is it. The route, the features index, the landing grid, the sitemap, the JSON-LD and the structured data pick it up automatically.

### Update the latest release

The site shows the latest release, not a download count. Update `SDK_VERSION` and the `SDK_RELEASES` array in `lib/sdk-content.ts`; the stats, release band, changelog page and JSON-LD update together. Never add an unverified download count, rating or testimonial.

### Update a link

Edit `lib/sdk-links.ts`. Internal links go through `next/link` and respect the optional base path; platform links are absolute `https://atai.ink/...` URLs.

## SEO and discoverability

The site is built to be crawled, shared and understood by both search engines and language models.

| Asset | Location | Purpose |
| --- | --- | --- |
| Canonical URLs | `app/layout.tsx`, page metadata | Prevents duplicate-content signals. |
| Open Graph + Twitter card | `app/layout.tsx`, `app/features/*` | Rich previews on social platforms. |
| `og-image.png` | `public/og-image.png` | 1200×630 social card built from the site's brand mark. |
| `sitemap.xml` | `app/sitemap.ts` | Lists the landing page, feature index, every feature page and the FAQ, security and changelog pages. |
| `robots.txt` | `app/robots.ts` | Allows crawling and points to the sitemap. |
| `manifest.webmanifest` | `app/manifest.ts` | Installable app metadata, icons and colors. |
| `llms.txt` | `public/llms.txt` | Concise, link-first index for LLM agents ([llmstxt.org](https://llmstxt.org)). |
| `llms-full.txt` | `public/llms-full.txt` | Full Markdown content for LLM ingestion and retrieval. |
| `humans.txt` | `public/humans.txt` | Human-readable team and technology credits. |
| `security.txt` | `public/.well-known/security.txt` | RFC 9116 security contact. |
| `browserconfig.xml` | `public/browserconfig.xml` | Microsoft tile configuration. |
| Per-feature OG image | `app/features/[slug]/opengraph-image.tsx` | Generated 1200×630 card with the feature name and tagline. |
| Markdown alternate | `app/features/[slug]/raw/route.ts` | Clean Markdown for LLM ingestion, linked with `rel="alternate"`. |
| JSON-LD | `lib/structured-data.ts` | `Organization`, `WebSite`, `SoftwareApplication`, `SoftwareSourceCode`, `WebPage`, `HowTo`, `FAQPage` and `BreadcrumbList` schema. |

If you add a top-level page, add it to `app/sitemap.ts` and to `public/llms.txt` so crawlers and LLMs can find it.

## Deployment

1. Deploy this folder as its own Vercel project.
2. Add `sdk.atai.ink` as the project's custom domain.
3. The canonical origin defaults to `https://sdk.atai.ink`. Override it with `NEXT_PUBLIC_SDK_SITE_URL` if needed.
4. Set `NEXT_PUBLIC_ATAI_PUBLISHABLE_KEY` from Atai → business → Getting started → Onboard Atai Analytics. Set `ATAI_API_KEY` (runtime key) if you want the `/api/health` probe and the boot health check.

No secrets are required to build or render the site. Optional environment variables are documented in `.env.example`.

### Environment variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SDK_SITE_URL` | No | `https://sdk.atai.ink` | Canonical origin used in metadata, sitemap and robots. |
| `SDK_BASE_PATH` | No | _(empty)_ | Optional path prefix when mounting inside the flagship app. |
| `NEXT_PUBLIC_ATAI_PUBLISHABLE_KEY` | No | _(empty)_ | Publishable browser key for Atai Analytics. It ships in the page and can only append events. |
| `ATAI_API_KEY` | No | _(empty)_ | Runtime key for the server health probe and server events. Never expose it to the browser. |

## Analytics

The site measures itself with Atai's own product, not a third-party vendor.

- `components/analytics/atai-analytics.tsx` renders the queue bootstrap and the deferred `https://atai.ink/atai-analytics.js` snippet with `data-atai-key`, on every route. The snippet records page views and route changes, clicks, time on page, 25/50/75/90% scroll depth, forms, rage and dead clicks, UTM/first-touch attribution and referral or direct traffic.
- `lib/analytics.ts` wraps `window.ataiAnalytics.track` and `conversion`. `data-atai-conversion` on a link records a conversion (`signup_started` on the primary CTA); `data-atai-event` records a custom event (`code_copied` when a code block is copied).
- `lib/atai.ts` creates the server client lazily with `Atai.fromEnv()`, so builds and tests run without `ATAI_API_KEY`. `instrumentation.ts` runs `atai.health.check()` once at boot, and `/api/health` exposes the same probe for a deploy check.
- `lib/csp.ts` allows `https://atai.ink` in `script-src` and `connect-src` and nothing else.
- The analytics feature page and the landing page show dashboard previews from `public/analytics/`, labelled "Sample data" and credited to a first user who sent them in.

`NEXT_PUBLIC_*` values are inlined at build time, so set `NEXT_PUBLIC_ATAI_PUBLISHABLE_KEY` before `pnpm build` (Vercel does this automatically). Without the key the snippet is omitted and the site records nothing.

To verify after deploying, open the site, run `window.ataiAnalytics.track("atai_setup_test", { source: "deploy" })` followed by `window.ataiAnalytics.flush()` in the console, then check for a `200` on `POST /api/analytics/collect`. The event appears under **Events received** in Atai. Add `?atai_debug=1` to a page to log the snippet's queue and collector responses.

### Embedded placement (optional)

To mount the site inside the flagship app temporarily, set `SDK_BASE_PATH=/sdk-site` and rewrite `sdk.atai.ink` to `/sdk-site` in the flagship proxy. No SDK code changes are needed; internal links use `next/link`, so the prefix applies automatically.

## Testing

```bash
pnpm test
```

The suite covers:

- `lib/sdk-content.test.ts` — catalog integrity: unique slugs, valid related links, required fields.
- `lib/analytics.test.ts` — browser event helpers are SSR-safe and forward to the snippet queue.
- `lib/csp.test.ts` — the policy allows the Atai analytics origin and drops the retired Vercel origins.
- `components/sdk-landing.test.tsx` — landing page renders key sections.
- `components/sdk-feature.test.tsx` — feature template renders copy and code.
- `app/sitemap.test.ts` — sitemap lists the landing, index and every feature; robots points at the sitemap.
- `lib/portability.test.ts` — the site never imports flagship-only modules.
- `lib/seo.test.ts` — reference URLs, JSON-LD fields, sitemap entries and LLM-file accuracy.
- `app/features/[slug]/raw/route.test.ts` — the Markdown alternate returns content and 404s correctly.
- `app/api/health/route.test.ts` — the health probe reports an unconfigured key and maps a live health response.

## Quality checks

```bash
corepack pnpm check   # typecheck + lint + test + build
corepack pnpm audit --prod --audit-level=high
```

The GitHub Actions workflow runs the same checks plus the production dependency audit on every push and pull request.

## Performance

- The particle field is capped at 30 fps through a demand-mode `FrameLimiter`; it pauses when the tab is hidden and drops to 1 fps when `prefers-reduced-motion` is set.
- The WebGL bundle is lazy-loaded with `next/dynamic`, so three.js does not block the initial page.
- Sentient is loaded through `next/font/local` with preload and a Times New Roman fallback.
- The background uses a dedicated compositor layer, `pointer-events: none` and no scroll-triggered canvas re-measurement.
- The Atai analytics snippet is deferred and batches events for up to five seconds; the runtime health probe runs once at boot, never per request.

## Deployment checklist

After deploying, verify:

- `https://sdk.atai.ink/llms.txt`
- `https://sdk.atai.ink/llms-full.txt`
- `https://sdk.atai.ink/manifest.webmanifest`
- `https://sdk.atai.ink/sitemap.xml`
- `https://sdk.atai.ink/robots.txt`
- `https://sdk.atai.ink/.well-known/security.txt`
- `https://sdk.atai.ink/features/ai/raw`
- `https://sdk.atai.ink/features/ai/opengraph-image`
- `https://sdk.atai.ink/api/health`

Then submit the sitemap in Google Search Console and Bing Webmaster Tools. Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` in the deployment environment if you use their verification tokens.

## Documentation

- `AGENTS.md` — architecture, content rules and deployment notes for contributors and coding agents.
- `SECURITY.md` — vulnerability disclosure policy.
- `CONTRIBUTING.md` — setup, checks and pull request checklist.

## Contributing

1. Create a branch from `main`.
2. Make focused changes and keep the copy in `lib/sdk-content.ts`.
3. Run `corepack pnpm check` (typecheck, lint, test and build).
4. Open a pull request describing the change and any new routes or SEO assets.

Keep the site self-contained: do not import from the flagship app, and keep platform links absolute.

## License

This repository is proprietary to Atai. All rights reserved. The `@atai-group/sdk` package is distributed separately under its own license.

---

<div align="center">

Built with Next.js and Tailwind CSS · [sdk.atai.ink](https://sdk.atai.ink)

</div>
