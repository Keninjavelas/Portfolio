
# Aryan Kapoor — Engineering Portfolio

**Live:** [keninjavelas.vercel.app](https://keninjavelas.vercel.app) · **Creative Archive:** [keninjavelas.xyz](https://keninjavelas.xyz/)

Focused, static portfolio for **Cloud, DevOps, and Backend Systems** roles—kept deliberately separate from my broader creative archive so hiring managers and engineers can audit core infrastructure work without clutter.



## Featured Work

| Project | Focus | Links |
| :--- | :--- | :--- |
| **IAMScope** | Multi-tenant IAM policy analysis (impact diffs, escalation graphs, timeline) | [Live](https://ia-mscope.vercel.app) · [GitHub](https://github.com/Keninjavelas/IAMscope) |
| **Reconcilyx** | Autonomous Kubernetes workload right-sizing in Go (Hub-and-Spoke) | [GitHub](https://github.com/Keninjavelas/Reconcilyx) |
| **Metis** | Cloud architecture review, Terraform HCL dry-runs & Monte Carlo cost modelling | [Live](https://web-five-silk-59.vercel.app/) · [Demo](https://youtu.be/GOxasWRXdSo) |
| **InfraMind** | VS Code static analysis engine for Terraform HCL2, K8s YAML & Docker Compose | [GitHub](https://github.com/Keninjavelas/InfraMind) |
| **GCC-GitOps-IDP** | Declarative Argo CD control plane tuned for a 2-node GKE cluster | [GitHub](https://github.com/Keninjavelas/GCC-GitOps-IDP) |

Also includes backend internship work at **Springer Capital** and a survey preprint on [Post-Quantum Cryptography & Zero-Trust Architecture](https://zenodo.org/records/20002606).



## Architecture & Design Decisions

* **Zero runtime framework overhead:** Built with static HTML (`index.html`), Tailwind CSS, vanilla TypeScript (`src/main.ts`), and Lucide icons compiled via Vite—fast initial load with no SPA hydration bloat.
* **Progressive disclosure:** Default view stays concise for quick scanning; deep architectural notes and explicit scope trade-offs live inside native HTML `<dialog>` modals (keyboard `Esc` accessible).
* **Resilient optional media:** Product captures under `public/screenshots/` stay hidden by default and reveal only on `onload`, preventing broken image states or empty placeholders when assets are omitted.
* **Accessibility & print hygiene:** Monochrome dark/light themes verified to WCAG AA contrast, keyboard focus states, scroll-spy navigation, and a clean single-column `@media print` stylesheet.
* **Hardened static delivery:** Security and caching headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) enforced at the edge via `vercel.json`.


## Repository Layout

```text
.
├── index.html                 # Markup, project copy, Open Graph metadata & <dialog> notes
├── src/
│   └── main.ts                # Scroll-spy, theme persistence, copy-email, modal & screenshot logic
├── public/
│   ├── avatar.png             # Portrait (falls back to monochrome AK monogram if absent)
│   ├── favicon.svg            # Site icon
│   ├── resume.pdf             # Linked from the primary Resume button
│   └── screenshots/           # Optional captures: iamscope.png, reconcilyx.png, metis.png, gcc-gitops-idp.png
└── vercel.json                # HTTP security and caching headers

```



## Updating Content & Local Verification

* **Swap resume or portrait:** Replace `public/resume.pdf` or `public/avatar.png` directly (no code changes required).
* **Add or update product screenshots:** Drop compressed PNGs into `public/screenshots/` using the filenames listed above; they render automatically once present.
* **Edit projects, links, or notes:** All copy and URLs live in `index.html`.

```bash
npm install
npm run dev      # Local dev server (http://localhost:5173)
npm run build    # TypeScript check (tsc --noEmit) + production build to dist/
npm run preview  # Serve built dist/ locally before pushing

```


## Deployment

Deployed automatically on **Vercel** from `main` using the standard Vite preset (`npm run build` → `dist/`).



## Contact

[GitHub](https://github.com/Keninjavelas) · [LinkedIn](https://linkedin.com/in/kapoor-aryan) · [Aryan.Kapoor3@proton.me](https://www.google.com/search?q=mailto%3AAryan.Kapoor3%40proton.me)
