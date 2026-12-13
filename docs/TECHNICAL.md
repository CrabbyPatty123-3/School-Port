# Technical architecture

Proposed stack: React, TypeScript, Vite, Tailwind CSS, Motion for React, Lucide icons; Git and Netlify. Inspect existing repository before scaffolding; use compatible versions and commit lockfile. Avoid unnecessary dependencies.

## Suggested structure
- `src/components/`: Header, Hero, Introduction, Journey, JournalDialog, Reflection, CertificateViewer, Footer, ScrollProgress.
- `src/data/`: typed itinerary and asset manifest.
- `content/`: Markdown templates provided in this package.
- Existing assets: preserve location until inventory; choose public static paths or Vite imports consistently.

Load Markdown at build time (e.g. Vite raw imports and a safe Markdown renderer); do not enable raw HTML unless sanitized. No runtime content editing or server. Use semantic HTML, responsive images, descriptive alt text, lazy loading below fold and reserved image dimensions. Use native dialog or an accessible dialog primitive with focus trap, Escape, backdrop handling, scroll lock and focus restoration. Only one active dialog at a time unless nested focus handling is explicitly implemented.

## Netlify
Use a standard static Vite build. Proposed netlify.toml settings: build command `npm run build`, publish directory `dist`. Use npm ci for reproducible local installs when lockfile exists. No SPA fallback needed for a single page using anchors. Verify case-sensitive asset paths, base URL and production build. Connect repository or upload built dist after approval; verify HTTPS public URL on a separate device. Free hosting is subject to usage limits and provider terms; no guaranteed perpetual availability.

## Privacy
No analytics or visitor data collection by default. No secrets or private files in public assets. Certificate view-only means no download button, not copy protection. Review images and certificate before public deployment.
