# Engineering Portfolio — Aryan Kapoor

Minimal monochrome engineering portfolio built with Vite, Tailwind CSS, TypeScript, and Lucide icons.

## Static Assets (`public/`)

Place static files in `./public/` so Vite serves them at root paths:

- `public/avatar.png` — Served at `/avatar.png` (falls back automatically to a monochrome `AK` circle if missing).
- `public/resume.pdf` — Served at `/resume.pdf` (linked from the primary Resume button).
- `public/screenshots/` — Optional product captures (`iamscope.png`, `reconcilyx.png`, `metis.png`, `gcc-gitops-idp.png`). Hidden by default until the file is added, then revealed automatically on load.

## Local Development & Build

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Type-checks and builds static output to dist/
npm run preview  # Preview the production build locally
```

## Deploy on Vercel

1. Push this repository to GitHub and import it in Vercel (or run `vercel`).
2. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`).
3. Security and caching headers are applied automatically via `vercel.json`.
