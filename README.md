# Sonda Studio Website

A premium portfolio website for Sonda Studio, a full-service media agency specializing in video content, PR, and social media management.

## Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [Vue Router 4](https://router.vuejs.org/)
- **Headless CMS**: [Storyblok](https://www.storyblok.com/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "Sonda Studio Website"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy `.env.example` to `.env` and set your Storyblok token:
   ```env
   VITE_STORYBLOK_TOKEN=your_storyblok_token
   ```
   Optional:
   ```env
   # Defaults to draft in dev and published in production.
   VITE_STORYBLOK_VERSION=published
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Build

Build the project for production:
```bash
npm run build
```

The build assets will be generated in the `dist/` folder.

### Quality Checks

Run static checks:
```bash
npm run lint
npm run typecheck
```

## Project Structure

- `src/site/`: the single-scroll homepage (content, components, styles, client and pre-render entries).
- `src/archive/`: the previous multi-page site, served under `/archive/`.
- `scripts/`: build helpers (pre-render, archive snapshot, preview noindex).

## Development Standards

This project follows the standards defined in [.agent/instructions.md](.agent/instructions.md), prioritizing the Composition API, strict TypeScript, and a mobile-first responsive design.

## CMS Integration

We use Storyblok for content management. Clients can manage:
- Video content and portfolios
- Service listings
- Testimonials and client logos
- General agency information

To see live previews in Storyblok, ensure the development server is running and configured as the preview URL in your Storyblok space settings.

## Site structure (rebuild, Dec 2026)

- `/` is the single-scroll homepage (`src/site/`). `npm run build` renders it to finished HTML at build time (`scripts/prerender.mjs`), so it loads fast and is fully readable without JavaScript. Old URLs (`/services`, `/work`, `/contact`, ...) redirect to the matching section (`public/_redirects`).
- `/archive/` keeps the previous site (`src/archive/`) at unlinked URLs: `/archive/`, `/archive/services`, `/archive/work`, `/archive/contact`. It is not in the navigation and is sent with `noindex` (`public/_headers`).

### Freezing the old texts

Archive pages read `src/archive/snapshot.json` first and only fall back to the live Storyblok story when a page has no saved copy. To freeze the old content before any Storyblok story is changed for the new site, run once (uses `VITE_STORYBLOK_TOKEN` from `.env`) and commit the file:

```bash
npm run archive:snapshot
```

### Editing the homepage in Storyblok

The homepage reads a story with the slug `one-pager`. Until it exists the page shows the default copy in `src/site/content.ts`. Every field is optional; an empty field keeps the default.

| Field | Type | Notes |
| --- | --- | --- |
| `hero_headline`, `hero_caption` | text | |
| `showreel` | asset (video) | plays muted on hover; defaults to the current hero video |
| `intro_label`, `intro_headline` | text | |
| `intro_text` | textarea | blank line between paragraphs |
| `work_label` | text | |
| `projects` | blocks: `client`, `title`, `scope` (text), `image` (asset), `video` (asset) or `video_url` (text) | video plays muted on hover; `image` is its thumbnail |
| `approach_headline` | text | |
| `lead_label`, `lead_title`, `lead_items` | text, text, textarea (one item per line) | left column |
| `support_label`, `support_title`, `support_items` | same | right column |
| `clients_label` | text | |
| `clients` | blocks: `name` (text), `logo` (asset), `solid` (boolean, for logos on a dark block), `scale` (number, optional size correction) | logos are sized automatically to look equally big on the white strip; a client without a logo shows its name |
| `contact_headline`, `contact_text`, `contact_thanks`, `email` | text | |
| `footer_tagline` | text | |
| `instagram_url`, `tiktok_url`, `facebook_url` | text | |

The content is baked in at build time, so publishing in Storyblok needs a new deploy (a Netlify build hook on Storyblok's publish webhook does this automatically). Inside the Storyblok editor (`?_storyblok` in the URL) the page loads the latest draft directly.

## Deployment (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- Redirects (archive fallback, old URLs) are in `public/_redirects`
- Set these environment variables in Netlify:
  - `VITE_STORYBLOK_TOKEN` (public Storyblok CDN token for published content)
  - `VITE_STORYBLOK_VERSION=published`
- Do not set management/personal Storyblok tokens in Netlify for this frontend app

## Client preview environment (rebuild)

The new single-scroll site is built on the `rebuild` branch and deployed by a
separate Netlify project (`sondastudios-preview`, production branch `rebuild`).
It never touches the `sondastudios` project, whose production branch stays
`holding` (the coming-soon page on sondastudios.com) until launch.

- Every push to `rebuild` redeploys the preview URL.
- The preview reads Storyblok **draft** content (`VITE_STORYBLOK_VERSION=draft`),
  so the client sees saved changes before they are published.
- `scripts/preview-noindex.mjs` adds `X-Robots-Tag: noindex` to every deploy
  except the production deploy of the `sondastudios` project, so the preview
  stays out of search engines and nothing needs undoing at launch.
