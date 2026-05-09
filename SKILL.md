---
name: fireside-design
description: Use this skill to generate well-branded interfaces and assets for Fireside, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map

- `README.md` - the canonical brand book: voice, tone, vocabulary, visual foundations, iconography
- `colors_and_type.css` - all CSS variables (color, type, spacing, radii, shadows, motion). Import from any HTML.
- `assets/` - logos (`fireside-icon.png`, `fireside-logo-for-light.png`, `fireside-logo-for-dark.png`) and the brand video
- `fonts/` - local font files (currently empty; fonts load from Google Fonts via the CSS)
- `preview/` - small specimen cards used by the Design System tab; useful for visual reference
- `ui_kits/marketing/` and `ui_kits/app/` - JSX components and a working `index.html` per surface

## Hard rules to enforce when generating

1. **Sentence case** headlines. Never Title Case, never ALL CAPS.
2. **Active voice, second person.** "You bring the question. We deliver the answer."
3. **No em-dashes** - use ` - ` (regular hyphen with spaces).
4. **Body text left-aligned**, max 60-75 characters per line.
5. **Ember (#FF6B35) is the accent**, not the wallpaper - ~60% of accent surface, not 100%.
6. **No emoji** as UI iconography. Use Lucide-style SVGs or the icons in `assets/`.
7. **No surveys / questionnaires / methodology / leverage / synergy** language. See README "Words to avoid."
8. **Don't redraw the flame logo.** Use the PNGs in `assets/`.
9. **The signature glow** (`box-shadow: 0 8px 32px rgba(255,107,53,0.15)`) is for cards and CTAs, never on the logo.

## Starter snippet

Any new HTML file should begin with:

```html
<link rel="stylesheet" href="colors_and_type.css">
```

Then use the variables (`var(--ember)`, `var(--font-display)`, `var(--glow)`, etc) instead of hard-coded values.
