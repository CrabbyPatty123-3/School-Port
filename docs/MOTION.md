# Motion and scrolling

User requirement: lively scrolling while preserving minimalism. Motion must support the narrative, not dominate it.

## Proposed implementation defaults
- Hero: subtle scroll-linked background parallax; clamp movement to avoid exposed edges. Disable on reduced motion and simplify on mobile.
- Section reveals: opacity 0 to 1 and translateY 16–30px to zero, 400–800ms, ease-out. Reveal once per page visit; modest stagger between related elements.
- Journal previews: alternating entrances with small movement, no horizontal overflow.
- Progress: thin sage line showing main document scroll progress; handle zero scroll range.
- Navigation: native anchor scrolling with sticky-header offset.
- Hover: photo scale 1.03–1.05, clipped to frame; do not rely on hover for functionality.
- Dialogs: gentle fade/scale, suggested 200–350ms; backdrop fade. Preserve main page scroll and trigger focus. Previous/next resets dialog reading position.

## Guardrails
No scroll hijacking, forced scroll snapping, custom cursor, bouncing, spinning, aggressive zoom, long loading intros or animation that delays access. Prefer transforms and opacity, avoid layout thrashing. Content must remain visible if animation initialization fails. Respect prefers-reduced-motion: disable parallax, smooth scrolling and entrance transforms; show content immediately. Keyboard focus must never land on invisible content. Test on touch devices and with reduced motion enabled.
