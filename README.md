# Educational Tour in Cebu — knowledge base

ADV103 academic portfolio for Charles Dowie T. Calunod. This package contains documentation and editable content templates, not an implemented website.

## Start here
- `AGENTS.md` — repository-level Codex instructions.
- `docs/REQUIREMENTS.md` — confirmed scope and acceptance criteria.
- `docs/CONTENT.md` — academic details, itinerary and asset mapping rules.
- `docs/DESIGN.md` — visual system and page layout.
- `docs/MOTION.md` — animation behavior and accessibility.
- `docs/TECHNICAL.md` — architecture, content loading and Netlify deployment.
- `docs/IMPLEMENTATION.md` — phased build and testing checklist.
- `docs/DEVLOG.md` — continuity and handoff record.
- `content/` — editable journal, introduction and reflection templates.

Copy these files into the existing project root, preserving your uploaded assets. Merge rather than overwrite any existing instructions or content. Asset paths have not been inspected and must be resolved during implementation. Visual details remain subject to prototype approval.

## Local prototype · December 13, 2026

The initial handoff above is preserved for context. A working React and TypeScript prototype now lives in `src/`. Use Node 22.20 or compatible, run `npm ci` and then `npm run dev`. Keep the original `portfolioAssets/` folder here. Sharp generates responsive WebP copies on startup and build.

Replace the bracketed prompts in `content/` with your paragraphs. Keep journal dates and destination headings for photo placement. You can leave the outer brackets around your writing. Only unchanged template prompts are hidden. The flight home photo also appears when Day 3 omits Other moments. Photos appear automatically, so skip the older image insertion instructions. See `src/photos.json` for filenames and captions and `src/content.ts` for mapping. The first word of each section heading selects its photo group. Intro and reflection headings come from the layout. Draft fallback copy in `src/main.tsx` is replaced as the corresponding Markdown is filled.

Run `npm run check`, then `npm run build` and `npm run preview`. With Chrome installed and the preview running on port 4173, run `npm test` in a second terminal. The static output is in `dist/`. Original photos are excluded from Git, so a clean remote build needs authorized access to those files. After approval, a manual Netlify upload of the locally built dist directory can avoid putting private originals in Git.
