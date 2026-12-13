# AGENTS.md

Repository-specific guidance for contributors and coding agents.

## What this repo is

The marketing site for `@atai-group/sdk`, deployed at `https://sdk.atai.ink`. It is a Next.js 16 App Router site with a fixed React Three Fiber particle background. The SDK itself lives in a separate repository.

## Commands

```bash
corepack pnpm install
corepack pnpm dev
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm test
corepack pnpm build
corepack pnpm check   # typecheck + lint + test + build
corepack pnpm audit --prod --audit-level=high
```

## Architecture

- `app/` — routes, metadata, sitemap, robots, manifest, OG images.
- `app/api/health/route.ts` — deploy probe that calls `atai.health.check()` with a 2.5s timeout.
- `components/landing/` — home page sections.
- `components/analytics/atai-analytics.tsx` — the Atai Analytics queue bootstrap, deferred snippet and `data-atai-*` click events.
- `components/gl/` — the particle field. Keep the visual design and shader output stable.
- `lib/sdk-content.ts` — the single source of truth for features, FAQ, stats, releases and resources.
- `lib/sdk-links.ts` — canonical URLs. The SDK reference is `https://atai.ink/sdk`; there is no `/sdk/reference` page.
- `lib/atai.ts` — lazy server client (`Atai.fromEnv()`); `instrumentation.ts` runs the boot health check.
- `lib/analytics.ts` — SSR-safe browser event helpers.
- `lib/csp.ts` — the Content-Security-Policy builder; `https://atai.ink` is allowed in `script-src` and `connect-src`.
- `lib/structured-data.ts` — JSON-LD builders.
- `public/llms.txt`, `public/llms-full.txt` — LLM-facing indexes.

## Content rules

- Never publish an unverified metric, download count, rating or testimonial. npm and GitHub data are public and will be checked.
- The site measures itself with Atai Analytics only: one publishable key in the page, no third-party analytics vendor. Never add a second snippet or a second analytics provider.
- Analytics copy must match the brief in the SDK docs: `windowDays` is 1–90, events are kept 90 days, funnels need two or more steps, reads need the runtime key, and `sampled: true` is a floor.
- Dashboard screenshots carry a "Sample data" label and a credit line unless the figures are verified and the contributor consented to publication.
- Use `https://atai.ink/sdk` for the SDK reference. Valid anchors include `#capabilities`, `#rest-endpoints`, `#quickstart`, `#api-keys`, `#errors`, `#limits` and `#security`.
- When adding a page, update `app/sitemap.ts`, the footer and the LLM files.
- Keep the particle field visually identical; optimize it under the hood only.
- Prefer server components. Add `"use client"` only for browser APIs or interaction.

## Performance constraints

- The WebGL field is capped at 30 fps through `FrameLimiter`; it pauses when the tab is hidden and drops to 1 fps for reduced motion.
- The WebGL bundle is lazy-loaded. Do not import `@/components/gl` statically into a server component.
- Keep the Sentient font loaded through `next/font/local`.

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

Submit the sitemap in Google Search Console and Bing Webmaster Tools.
