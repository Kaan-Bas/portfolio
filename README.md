# Kaan Bas — portfolio

A responsive personal portfolio using React, TypeScript and React Router. Vite handles development and production builds. Plain CSS keeps the design easy to change; Lucide supplies icons. There is no backend or contact form.

## Run locally

Node 22.13 or later is recommended. The build and checks also run on the current workspace's Node 22.12; an upstream lint dependency prints an engine warning on that version.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. For the production build:

```sh
npm run lint
npm run build
npm run preview
```

Use `npm run format` to format source files consistently.

## Project structure

```text
src/
  components/       Reusable layout, filters, cards and conceptual workflow visuals
  data/
    portfolio.ts    Personal details, links, projects, skills and background
    siemens.ts      Case-study contributions, evaluation and learnings
    projectImages.ts Screenshot imports, captions, alt text and dimensions
    seo.json        Titles and descriptions for each route
  pages/
    Home.tsx        Recruiter-focused homepage
    Siemens.tsx     Detailed graduation-project case study
    ProjectPage.tsx Data-driven IDCP, Folio and Loods 5 project pages
    NotFound.tsx    Custom 404
  App.tsx           Route definitions and shared layout
  main.tsx          React entry point and self-hosted font imports
  hooks/useFocus.ts Shared URL-based discipline selection
  media/            Project images, workspace.webp and organisation logos
  styles.css        Shared typography, navigation, homepage and contact
  cases.css         Case studies and technical diagrams
  gallery.css       Project previews and fullscreen viewer
public/
  favicon.svg       Custom KB favicon
  og-image.png      Social-sharing image
scripts/
  build-metadata.mjs       Static route entries, metadata, sitemap and robots.txt
  create-social-image.mjs  Renders a 1200 × 630 social image from the built homepage
  optimize-project-images.mjs Creates WebP previews from the supplied PNGs
tests/portfolio.spec.ts   Browser, navigation, responsive and accessibility checks
```

## Edit your content

Start in **`src/data/portfolio.ts`**:

- `profile`: name, availability, introduction, email, LinkedIn, GitHub and website origin.
- `focusAreas`: introductions for AI and software. The links under About and the filters select these entries.
- `featuredProject`: homepage Siemens card.
- `endeavourProject`: the Loods 5 webshop project card and detail-page content; its timeline entry is in `experience`.
- `projects`: IDCP, Folio, Loods 5 and any additional projects. Projects appear in the full overview and in filters matching their `focusAreas`.
- `cardTitle` and `cardLabel` optionally shorten the project name and describe the role on the homepage. Each `cardLinks` entry links to a section ID on the detail page. The logo and icons are in `src/components/ProjectCards.tsx` and the colours in `src/styles.css`.
- `previewTags` and `tags`: short and full technology lists for the case studies.
- `focusAreas` on a project: the matching filters (`ai` or `software`). `topics` describes the work displayed on project pages.
- `experience`, `education`, `skillGroups` and `about`: homepage content.

The contact email and social links are used throughout the site. Clear a social URL to show a labelled placeholder; an empty GitHub URL hides that optional link.

Recruiters can choose a discipline from About or use the project and skill filters. The URL preserves the choice, for example `/?focus=ai#work`, so it survives reloads and remains selected when returning from a case study. AI shows Siemens, Folio and IDCP. Software shows Folio, Loods 5 and IDCP. `Alles` restores the full overview.

The hero uses `src/media/workspace.webp`. If you change the image, update its alt text and dimensions in `src/pages/Home.tsx`. To refresh the social preview, run `npm run build` and then `node scripts/create-social-image.mjs` with Playwright Chromium installed. The next build includes the updated `public/og-image.png`.

The project cards use locally stored logos from [Siemens via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Siemens-logo.svg) and [Loods 5](https://loods5.nl/). Loods 5 is the webshop project at Endeavour.

The Siemens story is laid out in **`src/pages/Siemens.tsx`**. Its reusable lists are in **`src/data/siemens.ts`**. Keep the metric tied to the evaluated test cases and describe the solution as a prototype. The architecture in `src/components/Diagrams.tsx` is conceptual and does not reproduce internal systems or confidential data.

Screenshots appear only on project detail pages. The galleries use **`src/components/ProjectGallery.tsx`**. The supplied PNG originals stay in **`src/media/`**. The site imports WebP copies from **`src/media/optimized/`** for Siemens, IDCP and Loods 5. Edit captions, alt text and image imports in **`src/data/projectImages.ts`**, then assign an image array to a project's `images` field in `portfolio.ts`. A project without images gets a labelled placeholder. Visitors can browse images inline or enlarge the current image. The viewer shows a caption, image counter and navigation controls. Arrow keys work in both views. Closing the viewer returns focus to the preview.

To regenerate previews after replacing an original PNG, run `node scripts/optimize-project-images.mjs` with the Playwright Chromium browser installed. If you use the workspace's browser cache on Windows, first set `$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.artifacts\browsers'`. Update the width and height in `projectImages.ts` if the new image dimensions differ.

## Add a project

1. Add a `Project` object to `projects` in `src/data/portfolio.ts`, including a unique `slug`, matching `focusAreas`, `cardLinks`, `topics`, the supplied facts and contribution descriptions.
2. Add a title and description for `/your-slug` to `src/data/seo.json`.
3. Reuse an existing `visual`, or add your own labelled conceptual diagram in `src/components/Diagrams.tsx` and update the `Project.visual` union.

The project card and `/:slug` page are generated automatically. For a larger custom case study, add a page and route in `src/App.tsx`.

## Change the design

The top of **`src/styles.css`** contains the main colour and typography variables. Use `--paper` and `--surface` for the neutral backgrounds, `--coffee` for primary buttons and `--accent` and `--leaf` for emphasis. Adjust `--section-space` for vertical spacing and `.container` for content width. Each stylesheet groups its responsive layouts at the bottom. Manrope and DM Sans are bundled from Fontsource. The italic display text uses a local serif font.

## Tests

```sh
npx playwright install chromium
npm run build
npm test
```

Playwright tests run against the production preview at desktop (1440px), tablet (768px) and mobile (390px) widths. They cover the recruiter navigation flow, direct project URLs, metadata, overflow, the custom 404, keyboard access and WCAG A/AA checks using axe-core. Chromium is the only required test browser. For interactive inspection, use `npm run test:ui`.

## Hosting and metadata

The public address is `https://kaan-bas.nl/`. The existing `.github/workflows/deploy.yml` builds and publishes `dist/` when changes are pushed to `main`. Keep the custom domain configured as `kaan-bas.nl` in the repository's Pages settings; GitHub Actions deployments do not require a CNAME file.

Vite uses `base: '/'` in `vite.config.ts`. React Router uses `BrowserRouter`, with `/` as the homepage and clean project routes such as `/siemens`, `/folio`, `/idcp` and `/loods5`. `/projects` reuses the homepage and opens its project section. Existing navigation and filter links keep their section anchors and query parameters.

`npm run build` writes a separate HTML entry for every route in `src/data/seo.json`, for example `dist/siemens/index.html` and `dist/projects/index.html`. These files let GitHub Pages serve known routes on direct navigation and reload without SPA rewrites or a 404 redirect. Pages may add a trailing slash when serving a directory; React Router accepts either form. When adding a project, add its metadata entry so the build creates its direct-entry file.

Each entry contains its own title, description, canonical URL and Open Graph metadata. The build also creates a sitemap, robots.txt and `404.html` for unknown URLs. For a different domain, update `profile.siteUrl` and rebuild. No component styles or content depend on the hosting domain.

## Optional assets to provide next

- A portrait, if you want one added to the About section.
- A public CV PDF, if you want a download link.
- Approved, non-confidential project images or diagrams, and public repository links where sharing is allowed.
- Your preferred public domain, when you are ready to share the portfolio with recruiters.

The project galleries show the supplied Siemens, Folio, Loods 5 and IDCP screenshots. Case-study workflow diagrams are conceptual; no source code is displayed.
