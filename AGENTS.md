# Agent Instructions — Link Shortener Project

This file is the entry point for LLM coding agents working in this repository. All coding standards, conventions, and domain-specific guidance are split into focused documents in the `/docs` directory.

> ## ⛔ BLOCKING REQUIREMENT — MANDATORY DOCS READ
>
> **You MUST read every relevant `/docs` file BEFORE writing ANY code — no exceptions.**
> Generating code without first reading the applicable doc(s) is strictly forbidden.
> This is not optional. Skipping this step will produce incorrect, non-compliant code.
>
> **How to comply:**
> 1. Identify which area(s) your task touches (see table below).
> 2. Use `read_file` to load each relevant doc in full.
> 3. Only then begin writing or modifying code.

ALWAYS refer to the relevant `.md` file BEFORE generating any code:

| Area | Doc |
|------|-----|
| Authentication | [docs/auth.md](docs/auth.md) |
| UI Components | [docs/ui.md](docs/ui.md) |

## Non-Negotiable Rules

- **This is Next.js 16 with the App Router.** Pages Router does not exist in this project. Never use `getServerSideProps`, `getStaticProps`, or `pages/`.
- **TypeScript strict mode is on.** No `any`, no `// @ts-ignore` without a comment explaining why.
- **Never commit secrets.** All environment variables go in `.env` (gitignored) and are accessed via `process.env`. Never hardcode credentials, API keys, or database URLs.
- **Always run `npm run lint` after edits.** The project uses ESLint with Next.js core-web-vitals and TypeScript rules.
- Before writing code in an unfamiliar area, read `node_modules/next/dist/docs/` for the relevant Next.js 16 API — behaviour may differ from older versions.
- Don't use middleware.ts. It is depricated. Always use proxy.ts