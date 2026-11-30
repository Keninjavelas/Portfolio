# Engineering Portfolio — Aryan Kapoor

Two-layer static engineering portfolio (zero frameworks, zero build step) designed for a 15-second recruiter scan with native `<dialog>` architecture & trade-offs deep-dives for engineers.

## Local Assets

Files in `./assets/`:

- `./assets/avatar.png` — Portrait image (falls back to `./assets/avatar-placeholder.svg` if absent).
- `./assets/resume.pdf` — Resume PDF linked from the header navigation.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on Vercel

1. Import this repository in Vercel (or run `vercel` from the project root).
2. Set **Framework Preset** to **Other** and **Output Directory** to `.` (leave **Build Command** empty).
3. Security and caching headers are applied automatically via `vercel.json`.
