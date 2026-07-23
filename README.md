# MIPL Hanyang University

Official website source for the Metabolism & Integrative Physiology Laboratory
(MIPL), Hanyang University ERICA.

## Stack

- Next.js 16
- React 19
- Sanity Content Lake and embedded Sanity Studio
- Vercel
- Node.js 22.13 or newer
- pnpm 11.9

## Local development

```bash
pnpm install
pnpm run dev
```

Open:

- Website: `http://localhost:3000`
- Content Studio: `http://localhost:3000/studio`

Production build:

```bash
pnpm run build:vercel
```

## Environment variables

Copy `.env.example` to `.env.local`.

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=179cbrqy
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-07-23
```

These values identify the public Sanity dataset and are safe to expose to the
browser. Do not commit Sanity write tokens or other secrets.

## Sanity

- Project ID: `179cbrqy`
- Dataset: `production`
- Studio location: `/studio`
- Studio config: `sanity.config.ts`
- CLI config: `sanity.cli.ts`
- Schemas: `sanity/schemaTypes/`
- Client and queries: `sanity/lib/`

Editable document types:

- Member
- Publication
- News
- Site settings

The People and Publications pages request published Sanity documents and
revalidate them every 60 seconds. Sanity documents override matching built-in
records by member name or publication DOI. Records that have not been entered
in Sanity continue using the checked-in content, so editors can migrate the
existing site gradually without making other entries disappear.

Publishing a document in Studio normally appears on the site within one minute;
a Vercel redeployment is not required. Images for members, publications, and
news can be uploaded directly in Studio.

## Deployment

The repository is connected to the Vercel project `mipl-hanyang`. Vercel uses:

```text
Install command: pnpm install --frozen-lockfile
Build command: pnpm run build:vercel
Framework: Next.js
```

Add the three public Sanity environment variables from `.env.example` to
Vercel for Production, Preview, and Development.

## Main project structure

```text
app/                 Next.js pages and components
app/studio/          Embedded Sanity Studio route
public/              Images, publication previews, logos, and favicon
sanity/schemaTypes/  Content schemas
sanity/lib/          Sanity client, queries, types, and fallback content
sanity.config.ts     Studio configuration
sanity.cli.ts        Sanity CLI configuration
```
