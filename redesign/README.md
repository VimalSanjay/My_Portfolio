# Vimal Sanjay · One Mind. Three Dimensions.

A statically exported portfolio spanning identity design, product interfaces and engineering practice. The home composition uses independent HTML cards, an elliptical motion system and a replaceable original portrait layer.

## Run locally

Install Node 22.13 or newer. From the `redesign` directory of the GitHub branch, or the root of the standalone source, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. To build and serve the static export, run the following commands.

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

The production files land in `out/`. No backend, account, remote font host or API key is required. The development command uses webpack for consistent font and static export handling.

## Source map

| Directory | Responsibility |
| --- | --- |
| `app/` | App Router routes, metadata, sitemap and responsive design tokens |
| `components/Hero.tsx` | Independent portrait, foreground and background paths, three orbital project links |
| `components/Motion.tsx` | Persistent motion settings, route signature, GSAP and scrolling |
| `components/ProjectExplorer.tsx`, `ProjectGrid.tsx`, `Gallery.tsx` | Filters, thumbnail grids, native dialog, keyboard navigation and full-resolution artwork |
| `components/Sculpture.tsx`, `ThreeScene.tsx` | Lazy three-ring WebGL identity with a static vector fallback |
| `data/projects.json`, `data/catalog.ts` | Project records, image descriptions, editorial sections, roles, stack, links and publication order |
| `data/profile.ts`, `data/domains.ts` | Employment evidence, skills, résumé slots, contacts and engineering practice areas |
| `docs/` | Inventory, provenance, editorial review and verification notes |

## Editing the portfolio

Add a project record with a stable slug, domain and category. Give each artwork its real dimensions, a descriptive alt and a root-relative path. The index and detail routes use the published records in display order. Draft records stay out of static routes and the sitemap. Newly added projects need a fresh build.

The homepage uses `public/brand/portrait.png` when the file exists before building. Insert the exact supplied transparent original. The current fallback is an original folded brand mark. The complete hero reference is never used as a background.

The résumé centre accepts one approved PDF per discipline through the three entries in `data/profile.ts`. A missing PDF displays a direct request link using the existing published WhatsApp contact. The professional review notes describe the gaps in project evidence and employment dates.

## Deployment

The redesign lives under `redesign/` on the development branch. The original site remains at the repository root. To deploy with Vercel after public release approval, use **Next.js**, select **redesign** as the Root Directory, set the production branch explicitly and run `npm run build`. For static hosting, upload the contents of `out/` and enable directory indexes. Preserve the nested `_next/` assets and route directories.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building to update absolute metadata and sitemap URLs. The default origin is the private review Site. The hosting identity in `.openai/hosting.json` belongs to that private review Site.

[Asset register](docs/asset-inventory.csv) · [Migration notes](docs/assets.md) · [Profile and publication review](docs/content-review.md)
