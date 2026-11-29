# Portfolio

My personal portfolio: a single-page site showing selected projects, each with a gallery, tech stack and feature list.

**Live site:** https://theekshana-gimhan.github.io/my-portfolio/

## Featured projects

- **AI Persona Simulator:** voice-based training calls with Gemini-generated personas and scored feedback
- **FinTrack:** AI-assisted personal finance tracker
- **EduConnect:** education platform
- **HR Information System:** multi-tenant HRIS with payroll

## Tech

- React 19, TypeScript, Vite
- Tailwind CSS
- i18next for translations
- Spline for 3D elements, Phosphor Icons
- A build-time image optimiser that generates responsive variants and a manifest
- GitHub Actions deploying to GitHub Pages

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `out/` |
| `npm run preview` | Serve the production build locally |
| `npm run optimize:images` | Generate responsive image variants and `src/assets/image-manifest.json` |

## Adding a project

1. Copy screenshots into `src/assets/`.
2. Run `npm run optimize:images`.
3. Add an entry to `src/data/projects.ts`, using the original filenames for `image` and `gallery`.

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`. It optimises the images, builds with `BASE_PATH=/my-portfolio/`, and publishes `out/` to the `gh-pages` branch. See `README-GH-PAGES.md` for details.
