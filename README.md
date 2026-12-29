# Portfolio

Portfolio of Mathieu Hoyer, developer: the kipit labs projects and Showmière, each colouring the page.

Projects are listed in `src/lib/projects.ts`, their texts in `messages/*.json` and their pictures in `public/projects/`.

## Stack

- Next.js 16 (static export)
- React 19 + TypeScript
- Tailwind CSS 4
- pnpm
- Docker (nginx), built and deployed by Forgejo Actions

## Setup

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

Static output is written to `out/`.

## Docker

```bash
docker compose up --build
```

Serves on http://localhost:8080

## Release

```bash
pnpm release
```

Run from an up-to-date `main`: lints, typechecks, bumps `package.json`, commits, then pushes the commit and a `X.Y.Z` tag. The tag runs [`docker-publish`](.forgejo/workflows/docker-publish.yaml), which builds the image, pushes it to the Forgejo registry and pins it in `homelab/ops` for ArgoCD to deploy. Pushes to `main` alone do not build or deploy.

The Proton Pass items it needs are listed at the top of the workflow. The only secret stored in Forgejo is `PROTON_PASS_PERSONAL_ACCESS_TOKEN_PROD`.
