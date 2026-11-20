# BASPLab

A standalone Astro website for the BASP Research Laboratory. This project is independent of the neighbouring `basplib-astro` website.

## Develop

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro (normally `http://localhost:4321`).

```sh
npm run check   # Astro / TypeScript diagnostics and content schemas
npm run build   # Static production site in dist/
npm run preview
```

## Pages

| URL | Content |
| --- | --- |
| `/` | Focused About page with the laboratory introduction and video |
| `/research/` | Latest publications for the Yves Wiaux and Kazu Akiyama groups |
| `/people/` | Combined Faculty, Current members and Alumni directory |
| `/people/<slug>/` | Individual current-member profile pages |
| `/faculty/` | Legacy redirect to the Faculty tab on `/people/` |
| `/faculty/<slug>/` | Individual faculty biographies and contact details |
| `/opportunities/` | Research enquiries and application guidance |

## Update content

The three collections are defined in `src/content.config.ts`. Each entry is a Markdown file with YAML metadata followed by its text. See existing files for complete examples.

- `src/content/research/`: research highlights. Use `stage: ongoing` or `stage: latest` for the two listing sections, and `statusLabel` to distinguish manuscripts in preparation, published papers and preprints. The earlier-work section links to BASPLib. Use `order` to control display order; lower numbers appear first. Use a precise `publishedLabel` without inventing a publication day. Images are illustrative unless their captions explicitly say otherwise.
- `src/content/people/`: profiles. `group` is `faculty`, `member`, or `alumni`. Moving someone to alumni only requires updating their group, role and relevant links. Optional portraits belong in `public/images/`.
- `src/content/opportunities/`: current enquiries. Set `status: closed` to remove an entry from the live listing. The initial page is specifically written for expressions of interest; adapt its labels when adding actual funded vacancies.

The Research page reads the latest publications for both faculty groups from `src/data/publications.json`. The daily GitHub Actions workflow runs `scripts/update-publications.mjs`, which refreshes each group from its Heriot-Watt Pure RSS feed.

Content was prepared from the existing BASP website and linked research records. See [CONTENT-SOURCES.md](CONTENT-SOURCES.md) for source URLs and [ASSETS.md](ASSETS.md) for image provenance. Confirm roles and recruitment information with the lab before launching.

## Design and structure

- `src/layouts/Layout.astro`: shared header, mobile navigation, metadata and footer.
- `src/styles/global.css`: palette, typography, spacing and shared utilities. Tailwind 4 is also available.
- `src/lib/paths.ts`: base-aware page and asset paths. Use `href('research/')` rather than hardcoding root URLs.
- `public/images/basplab-logo.png`: existing official BASPLab logo. The favicon is a simple initial-based site icon.

The palette uses off-white, charcoal and a restrained deep-teal accent. The site includes keyboard focus styles, a skip link, responsive layouts and reduced-motion support. The About section embeds the supplied laboratory video through YouTube's privacy-enhanced player, with a direct YouTube link as a fallback. There is no analytics or backend service.

## Hosting

The project outputs static HTML to `dist/`. No hosting destination or domain has been configured and nothing is published automatically.

For a confirmed custom domain, set `SITE_URL` in the build environment. For a project hosted below a URL path (for example GitHub Pages), also set `BASE_PATH` to that path. The config reads these values from the build process environment:

```sh
# Replace this illustrative hostname and path with the confirmed deployment values.
SITE_URL=https://example.org BASE_PATH=/BASPLab/ npm run build
```

When `SITE_URL` is set, pages emit canonical URLs. The default base is `/`. Keep source URLs and official university footer links up to date. A launch should also map redirects from the old laboratory URLs and update the BASP umbrella site's links.
