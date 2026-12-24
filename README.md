# Branden Morgan

A personal site about software engineering, writing, and tabletop gaming. It uses Next.js, React, Tailwind CSS, and Skeleton theme palettes.

## Run locally

Use Node.js 22, which is also used by the deployment workflow.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. Run `npm run check` to check TypeScript, `npm run build` to export the site into `out/`, and `npm run preview` to serve that export locally.

## Update content

- Edit [src/content.ts](src/content.ts) for chapter titles, descriptions, and shared placeholder copy.
- Edit [src/app/page.tsx](src/app/page.tsx) for the homepage and [src/app/\[section\]/page.tsx](src/app/%5Bsection%5D/page.tsx) for the chapter and About layout.
- Edit [src/app/globals.css](src/app/globals.css) for the shared styling and Editorial palette.

The pages are available at `/`, `/engineering/`, `/writing/`, `/tabletop/`, and `/about/`. Existing links such as `/#/writing` redirect in the browser.

## Deploy to GitHub Pages

In the repository’s **Settings → Pages**, set **Source** to **GitHub Actions**. The [Pages workflow](.github/workflows/pages.yml) builds and publishes `out/` when changes are pushed to `master`.
