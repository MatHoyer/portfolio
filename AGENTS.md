# Portfolio

Static site (Next.js export served by nginx), in English and French. `README.md` has the setup and the release.

## Rules
- It is a static export (`output: "export"`): no server actions, route handlers that need a request, middleware or image
  optimization.
- Every text is in both `messages/en.json` and `messages/fr.json` (next-intl), never in a component.
- A project is an entry in `src/lib/projects.ts`, its texts under `projects.<id>` in both message files, and its pictures
  in `public/projects/`. Its colours are exactly those of its logo.
- `NEXT_PUBLIC_*` values are baked in at build time and public: never put a secret there.

## Before a pull request
No CI runs on pull requests: run `pnpm lint`, `pnpm exec tsc --noEmit` and `pnpm build` yourself, and look at the page in
both languages, light and dark, on a phone width too.

## Release
`pnpm release` bumps, commits, tags and pushes to `main`, and the tag deploys to production: only when asked.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
