# Contributing

## Setup

```bash
corepack pnpm install
corepack pnpm dev
```

The dev server runs at `http://localhost:3000`.

## Before opening a pull request

Run the full check:

```bash
corepack pnpm check
```

This runs type checking, ESLint, Vitest and a production build.

## Content rules

- Do not add unverified metrics, download counts, ratings or testimonials. npm and GitHub data are public.
- Use `https://atai.ink/sdk` for the SDK reference, never `/sdk/reference`.
- Add new pages to `app/sitemap.ts`, the footer and `public/llms.txt` / `public/llms-full.txt`.
- Keep the particle field visually identical. Optimize it under the hood only.
- Use `https://sdk.atai.ink` as the canonical site URL.

## Pull request checklist

- [ ] `pnpm check` passes.
- [ ] New pages have canonical metadata and a single `h1`.
- [ ] Visual changes include a screenshot.
- [ ] No secrets, tokens or personal data are committed.

See `AGENTS.md` for architecture and deployment details.
