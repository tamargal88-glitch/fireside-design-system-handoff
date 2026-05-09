# Fireside Design System

Fireside is a conversational research product. It replaces cold, transactional surveys with **warm dialogue at scale** — bring a question, get a real answer in days, not quarters. The brand's personality is the antithesis of clinical SaaS: it sounds like a senior agency strategist, looks like a hearth in a real living room, and feels like the moment a real conversation actually starts.

This folder is the canonical home for Fireside's design language: tokens, typography, logos, voice, and ready-to-use UI components.

> **Sources used to build this system**
> - `uploads/fireside-icon.png`, `fireside-logo-for-light.png`, `fireside-logo-for-dark.png` — the official logos
> - `uploads/Untitled design (6).mp4` — brand motion reference (copied to `assets/fireside-brand-video.mp4`)
> - Brand guidelines pasted into the project description (voice, tone, palette, type, motifs)
>
> **Substitution flag:** the user mentioned `DM_Sans,Fraunces.zip` and `Fraunces.zip` font uploads but they did not arrive in the project filesystem. Both families are loaded via Google Fonts (Fraunces variable + DM Sans + JetBrains Mono) inside `colors_and_type.css`. **If you have licensed `.woff2` files, drop them into `fonts/` and switch `colors_and_type.css` to a local `@font-face` block.**

---

## Index

| File | What's in it |
|---|---|
| `README.md` | This file — context, voice, visual foundations, iconography, manifest |
| `SKILL.md` | Self-contained skill spec so this folder works as an Agent Skill in Claude Code |
| `colors_and_type.css` | All CSS custom properties — color, type, spacing, radii, shadows, motion. Import this from any HTML in the project. |
| `assets/` | Logos, brand video, raster art |
| `fonts/` | Local font files (currently empty — fonts load from Google Fonts CDN) |
| `preview/` | Small HTML cards rendered in the Design System tab — palette swatches, type specimens, components |
| `ui_kits/marketing/` | Marketing-site UI kit: hero, nav, feature blocks, gradient CTA, footer |
| `ui_kits/app/` | Product UI kit: dashboard, conversation viewer, themes panel |
| `slides/` | (none — no deck template was provided) |

---

## Brand essence

Fireside evokes the timeless human tradition of gathering around a fire to share stories, insights, and truths. It's the antithesis of cold, transactional surveys — warm, meaningful dialogue at scale.

Five pillars: **Warmth · Authenticity · Gathering · Illumination · Trust**.

---

## Content fundamentals

### Voice
We sound like a **senior agency strategist** — confident, warm, specific. Not a SaaS PM (no feature dumps, no "leverage / synergy / empower"). Not an academic researcher (no "methodology / instrumentation / rigorous research design"). The voice has authority because it's *specific*, never because it's loud.

### Tone matrix

| Attribute | What it sounds like | Example |
|---|---|---|
| Warm | Friendly, human | *"Let's hear what your customers really think."* |
| Clear | Jargon-free, direct | *"Days, not quarters."* |
| Confident | Assured but not arrogant | *"You bring the question. We deliver the answer."* |
| Inviting | Inclusive, draws people in | *"Bring us your next brand decision."* |

### Casing & person
- **Sentence case** for everything — headlines, buttons, nav, labels. **Never Title Case. Never ALL CAPS.**
- **Active voice, second person.** "You" speaking to the reader. The product is "we."
- One eyebrow uppercase tag (`tracking: 0.04em`) is allowed for label/category text, but body and headline copy stays sentence case.

### Rhythm
- One idea per paragraph. **Three lines max** in any paragraph.
- Body text **always left-aligned**. Don't center paragraphs.
- Line length: 60-75 characters. (The CSS sets `max-width: 68ch` on `<p>`.)
- Headlines can use **Ember color** for emphasis on a key word or two — never the whole line. Example: "*Warm conversations at* <span style="color:#FF6B35">scale</span>."
- **No em-dashes.** Use a regular hyphen with spaces around it: `space - space`.

### Vocabulary

**Use:** conversation, dialogue, insights, understanding, clarity, warmth, connection, authentic, gather, share, discover, voice, hear, listen, real, deliver, decide, ship, launch.

**Avoid:**
- *survey, questionnaire, poll* (only acceptable in direct comparison to what we replace)
- *data collection, extraction*
- *leverage, empower, synergy, solutions, all-in-one* — SaaS jargon
- *methodology, instrumentation, rigorous research design* — academic-research jargon
- *AI researcher, AI moderator, all-in-one research platform* — claimed by competitors

### Emoji
**No emoji in product or marketing surfaces.** The brand carries warmth through type, color, and photography — not glyphs. In strictly informal social contexts an occasional 🔥 is acceptable but should not become a pattern.

### One-line gut check
> "Would Listenlabs, Strella, or Conveo write this sentence?"
>
> If yes — rewrite it. We're not in their bucket.

### Examples

✅ **Good**
> "You bring the question. We deliver the answer."
> "Days, not quarters."
> "Real conversations, with the people who matter."
> "Stop reading dashboards. Start hearing your customers."

❌ **Avoid**
> "Leverage our AI-powered research platform to unlock customer insights." *(SaaS jargon, passive value claims)*
> "Our methodology employs rigorous instrumentation to capture qualitative signal." *(academic register)*
> "AI MODERATOR FOR YOUR NEXT STUDY." *(competitor-claimed term, ALL CAPS)*

---

## Visual foundations

### Color
Ember (`#FF6B35`) is the brand. About 60% of accent surface area should be Ember; Amber, Flame, and Golden are spice, not entrees. Charcoal (`#2D2A26`) is the primary text and the dark surface — note that it's a *warm* near-black, not pure `#000`. Cream (`#FDF8F3`) is the default light background; it's slightly warm-tinted off-white that makes the page feel like paper, not a screen.

The **Fireside Gradient** (`Flame → Ember → Amber → Golden`, 135°) is reserved for hero panels, final CTAs, and accent moments. Don't use it on body text or as a background for a whole page.

### Type
**Fraunces** for display and headlines (warm serif with optical-size personality, weights 500-700). **DM Sans** for body and UI (clean geometric sans, weights 400-700). **JetBrains Mono** for code. The Fraunces / DM Sans pairing is the brand signature — don't swap unless there's a strong reason. Headlines tighten with `letter-spacing: -0.02em`.

### Spacing
4-px base. `--s-1` through `--s-24`. Section vertical rhythm is generous — favor `--s-16` (64px) and `--s-20` (80px) between content blocks; the brand should feel like it has room to breathe, like a living room rather than a feature dump.

### Backgrounds
- Default: solid Cream (`#FDF8F3`). Pages feel like paper.
- Heroes & final CTAs: the Fireside Gradient, often with **soft ember-shaped glows** layered behind content.
- Dark mode: Warm Night (`#1A1816`) — never pure black.
- **Ember shapes** (organic floating blobs with Ember→Amber gradient, Gaussian blur, 40-60% opacity) cluster in corners or diagonal arrangements, never centered or symmetrical. They're decorative atmosphere, not pattern.
- No repeating textures. No dot grids. No noise overlays.

### Imagery
Real homes, real-feeling people, phone or tablet in hand. Warm light, shallow depth of field, slightly **ember-tone color grade** so disparate scenes still read as Fireside. Lean toward UGC-style and away from corporate stock (no conference rooms, no suits, no shaking hands).

### The signature glow
Cards and CTAs carry a soft warm shadow:
```css
box-shadow: 0 8px 32px rgba(255, 107, 53, 0.15);   /* default */
box-shadow: 0 12px 40px rgba(255, 107, 53, 0.25);  /* hover */
```
Available as `var(--glow)` and `var(--glow-hover)`, or the `.glow` utility. **Do not** apply this glow to the logo itself — it's for cards and CTAs only.

### Corner radii
Soft but not pillowy. Default is `--r-md` (12px) for cards; `--r-lg` (16px) for surfaces; `--r-pill` for buttons. Avoid `0` corners (too clinical) and `>32px` (cartoony) outside hero shapes.

### Borders
Use `--border` (`#E8E4DF`) sparingly — Fireside leans on shadows and tonal contrast, not lines. When a divider is needed, use `1px solid var(--border)`.

### Motion
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` for `ease-out` (the workhorse). `cubic-bezier(0.65, 0, 0.35, 1)` for symmetric `ease-in-out`.
- **Durations:** 140ms for micro (color, opacity), 220ms for everything else, 420ms for big surface entrances.
- **Style:** soft fade + 4-8px translate. **No bounces, no springs, no overshoot.** Motion is warm but composed.
- Ember shapes drift slowly (8-12s loops) — barely perceptible.

### Hover states
- **Buttons:** Ember → Flame (`#E85D04`), `--glow` → `--glow-hover`, no scale change.
- **Cards:** `--glow-hover` and `translateY(-2px)`. Border doesn't change.
- **Links:** color stays Ember, an underline (`border-bottom: 1px solid currentColor`) reveals.

### Press states
- **Buttons:** `transform: scale(0.98)` and remove the glow for a 60ms moment, then ease back.
- **Cards:** flatten the lift, keep glow.

### Transparency & blur
Used sparingly. The signature is the **ember glow** (a translucent shadow, not a backdrop blur). When backdrop blur *is* warranted (a sticky nav over content), use `backdrop-filter: blur(12px) saturate(1.1)` and a Cream overlay at 80% opacity — never frosted dark glass.

### Layout rules
- 12-column grid, 1280-1440px content max-width.
- Generous left/right margins on marketing pages — 96px desktop, 24px mobile.
- Sticky nav is acceptable; sticky CTAs at bottom of mobile are acceptable. No floating chat bubbles.
- Body text always left-aligned. Headlines can be left or center, never right-aligned.

---

## Iconography

Fireside ships **without an in-house custom icon set**, and no codebase was provided. The system standardizes on **Lucide** (lucide.dev) — its rounded, 1.5-stroke aesthetic matches the warm, friendly geometry of the flame mark.

- **Format:** SVG, 24×24 viewbox, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Color:** inherit from parent (`color: var(--fg)` or `var(--accent)`). Never hard-code icon colors.
- **Sizing:** 16 / 20 / 24 / 32 px. Avoid 12px and below — they fight the rounded line caps.
- **Source:** load from CDN (`https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/<name>.svg`) or the Lucide React/JS library. UI kits in this repo use inline SVG copies for offline portability.
- **Substitution flag:** Lucide is a **substitution** — no proprietary icon set was provided by the user. If Fireside has a custom icon library, drop it into `assets/icons/` and update this section.

**Emoji:** the brand does not use emoji as iconography. **Unicode glyphs** (·, →, ⌘, ⏎) are acceptable for in-text micro-typography but not as standalone UI icons.

**Logos** are PNG (provided by the user). The flame icon should never be redrawn or recolored.

---

## Don't

- Don't recolor the flame icon. Ember stays Ember.
- Don't put the gradient on body text.
- Don't add drop shadows to the logo. The glow is for cards and CTAs.
- Don't write Title Case headlines. Don't ALL CAPS them.
- Don't pad designs with stock dashboards or feature dumps.
- Don't use emoji as UI icons.
