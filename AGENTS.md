# Agent Instructions — Link Shortener Project

This file is the entry point for LLM coding agents working in this repository.

## Non-Negotiable Rules

- **This is Next.js 16 with the App Router.** Pages Router does not exist in this project. Never use `getServerSideProps`, `getStaticProps`, or `pages/`.
- **TypeScript strict mode is on.** No `any`, no `// @ts-ignore` without a comment explaining why.
- **Never commit secrets.** All environment variables go in `.env` (gitignored) and are accessed via `process.env`. Never hardcode credentials, API keys, or database URLs.
- **Always run `npm run lint` after edits.** The project uses ESLint with Next.js core-web-vitals and TypeScript rules.
- Before writing code in an unfamiliar area, read `node_modules/next/dist/docs/` for the relevant Next.js 16 API — behaviour may differ from older versions.
- Don't use middleware.ts. It is depricated. Always use proxy.ts