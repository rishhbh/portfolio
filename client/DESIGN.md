---
version: "3.0.0"
name: "Editorial Monochrome"
description: "A calm, dual-tone editorial portfolio system combining classic book typography, hairline grids, subtle film grain, and weighted motion."
tones:
  light:
    routes: ["/", "/experience", "/resume"]
    bg: "#f5f5f4"
    panel: "#fcfcfb"
    ink: "#1f1f1f"
    muted: "#6e6e6e"
    rule: "#d6d6d4"
  dark:
    routes: ["/projects", "/projects/:slug", "/skills", "/contact"]
    bg: "#1a1a1a"
    panel: "#232323"
    ink: "#e8e8e6"
    muted: "#8c8c8a"
    rule: "#353535"
typography:
  serif: '"EB Garamond", Garamond, "Times New Roman", serif'
  sans: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
  mono: '"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace'
geometry:
  border-radius: "0px (Sharp rectangular geometry)"
  border-width: "1px solid var(--rule)"
  shadows: "Soft, diffused atmospheric elevation (--shadow-closed, --shadow-open)"
---

## Overview

The frontend implements an **Editorial Monochrome** design system built around restraint, typographic hierarchy, and tactile pacing. Instead of bright accent colors, heavy boxes, or loud visual chrome, contrast comes from pairing **EB Garamond** display headlines with **Inter** prose and **JetBrains Mono** technical metadata over warm paper-stone (`#f5f5f4`) and deep charcoal (`#1a1a1a`) surfaces.

Every route carries its own tone (`light` or `dark`), transitions like a rising sheet of paper (`1.35s`), and anchors navigation inside a single frosted floating dock at the bottom of the viewport.

- **Visual Philosophy:** Editorial typography, strictly monochrome palette, `0px` corner radii, `1px` structural hairlines, subtle `3.5%` monochrome film grain.
- **Spatial Model:** Full-viewport (`100dvh`) independent scroll panels with hidden native scrollbars, Lenis weighted inertia, a progressive bottom backdrop blur, and generous bottom padding so the floating dock never obscures content.
- **Dual-Tone Rhythm:** Content pages alternate naturally between light paper and dark ink (`home` light → `projects` dark → `experience` light → `skills` dark → `resume` light → `contact` dark).

---

## Color Tokens & Surface Tones

Color is strictly achromatic. There are no brand accent hues; emphasis is achieved through ink weight, opacity, italics, hairline borders, and light/dark tone shifts.

### Light Tone (`[data-tone="light"]`, Default)
Used on **Home**, **Experience**, and **Resume**.
- `--bg`: `#f5f5f4` — Warm stone page canvas
- `--panel`: `#fcfcfb` — Elevated surface (dock, inputs, terminal, cards)
- `--ink`: `#1f1f1f` — Primary text, active markers, solid buttons
- `--muted`: `#6e6e6e` — Secondary copy, metadata, placeholders
- `--rule`: `#d6d6d4` — `1px` dividers, input borders, link baselines
- Top radial wash: `radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 255, 255, .45), transparent 70%)`

### Dark Tone (`[data-tone="dark"]`)
Used on **Projects**, **Project Detail**, **Skills**, and **Contact**.
- `--bg`: `#1a1a1a` — Deep charcoal page canvas
- `--panel`: `#232323` — Elevated surface
- `--ink`: `#e8e8e6` — Primary off-white ink
- `--muted`: `#8c8c8a` — Secondary text and metadata
- `--rule`: `#353535` — Subtle structural hairlines
- Top radial wash: `radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 255, 255, .028), transparent 70%)`

### Atmospheric Texture & Selection
- **Film Grain (`body::after`):** Fixed full-screen SVG `feTurbulence` noise (`180px` tile, `opacity: 0.035`, `pointer-events: none`, `z-index: 15`) giving flat digital monochrome subtle paper texture.
- **Text Selection (`::selection`):** Inverted solid ink (`background: var(--ink); color: var(--bg)`).
- **Synchronized Tone Switching:** Root `html`, `body`, and dock colors transition over `.7s var(--io) .2s`, while `<meta name="theme-color">` updates immediately on route change (and pre-hydrates inline in `index.html` before first paint to prevent dark/light flash).

---

## Typography

| Role | Font Family | Scale & Treatment | Usage |
| :--- | :--- | :--- | :--- |
| **Hero Display** | `EB Garamond` | `clamp(2.75rem, 7vw, 5.25rem)` / `1.08`, `-0.025em` tracking, `font-weight: 400`, `text-wrap: balance` | Home headline (`italic` emphasis via `<em>`) |
| **Page Title** | `EB Garamond` | `clamp(3.25rem, 8vw, 6rem)` / `1.06`, `-0.028em` tracking, `font-weight: 400` | Inner page titles (`.page-title`) |
| **Scroll Statement** | `EB Garamond` | `clamp(1.85rem, 4.2vw, 3rem)` / `1.32`, `-0.012em` tracking, `text-wrap: pretty` | Home manifesto (`ReadStatement`) |
| **Section / Item Title** | `EB Garamond` | `clamp(1.85rem, 3.2vw, 2.4rem)` / `1.2`, `-0.015em` tracking | `h3` inside `.items` rows, dock items (`1.625rem`) |
| **Body Copy** | `Inter` | `1.0625rem` (`17px`) / `1.7` (`.body p` at `1.68`), max-width `38rem`–`40rem` | Paragraphs, descriptions, inputs, dock trigger |
| **Technical Metadata** | `JetBrains Mono` | `0.75rem`–`0.875rem` (`12px`–`14px`), `tabular-nums` for live counts/times | Sticky `.meta` column, `.kbd` shortcuts, metrics, terminal, outline buttons |

- **Ligatures & Rendering:** `font-optical-sizing: auto`, `text-rendering: optimizeLegibility`, and `-webkit-font-smoothing: antialiased`.

---

## Layout & Grid System

### Viewport Shell
- `html`, `body`, `#root`, and `.app-main` are locked to `height: 100dvh; overflow: hidden` with native scrollbars hidden across all engines.
- Each route lives in its own `.page` (`position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain`).
- Bottom clearance (`padding-bottom: clamp(8rem, 18vh, 11rem)` on `.wrap` / `.wrap-wide`) guarantees scrolled content always clears the floating bottom dock.

### Content Containers
- **Standard Container (`.wrap`):** `max-width: 62rem` (`992px`), centered, `padding: 0 2rem`.
- **Wide Container (`.wrap-wide`):** `max-width: 72rem` (`1152px`), centered, `padding: 0 2rem`.

### Editorial Index Rows (`.items` / `.item`)
- **Desktop (`> 48rem`):** Two-column CSS grid `grid-template-columns: 12rem 1fr` with `gap: .5rem 2.5rem`, `padding: 2rem 0`, and `border-bottom: 1px solid var(--rule)` (transparent on `:last-child`).
- **Sticky Metadata Column (`.meta` / `.label`):** Pinned via `position: sticky; top: 3rem; align-self: start`.
- **Focus Dimming:** When hovering or focusing within any `.item`, sibling `.item` rows smoothly dim to `opacity: 0.38` (`@media (hover: hover)` and `:focus-within`).
- **Anchor Indicator (`.items-anchored`):** Hovering or focusing a row scales a `4px × 4px` square `--ink` dot (`h3::before`) at `left: -1rem`.
- **Responsive (`<= 48rem`):** Collapses to `1fr`, stacking `body` above `meta` (or `meta` above `body` for `.contact .item` and `.item:has(> .label)`), unsticking `.meta`.

### Experience Timeline (`.experience-timeline`)
- Adds a continuous `1px` vertical `var(--rule)` rail on `.body::before` (fading out to `transparent` on the last item) and a `5px × 5px` square node marker (`.body::after` with `3px solid var(--bg)` cutout)—`--ink` for the most recent role, `--muted` for earlier entries.

---

## Motion & Interaction System

### Timing Tokens
- `--ease`: `cubic-bezier(.16, 1, .3, 1)` — crisp ease-out for typography, underlines, and micro-interactions.
- `--io`: `cubic-bezier(.22, 1, .36, 1)` — slow, weighted ease-out for sheet transitions, dock expansion, and tone shifts.
- `--dur`: `1.35s` — cinematic page transition duration.

### Page Transitions & Dual-Slot Routing (`App.tsx`)
- Navigating mounts/reveals the incoming `.page.entering` above the outgoing `.page.leaving`:
  - **Entering:** Slides up from `translateY(100%)` with a high-contrast `1.5px` top paper edge (`var(--ink)` / `rgba(232, 232, 230, .52)` on dark), a corner registration notch (`::before`), and deep elevation shadow, while `.wrap` trails `60px` behind (`trail` keyframe).
  - **Leaving:** Dims with a black overlay (`.page-dim`, `opacity: 0` → `0.72`) and recedes subtly (`translateY(-5vh) scale(.985)`).
- `ProjectDetail` alternates between two slots (`project-detail-a` and `project-detail-b`) so navigating from one project directly into another plays the full sheet transition.
- **Lenis Smooth Scroll (`useLenisScroll`):** Attached to the active `.page` container (`duration: 1.8`, exponential deceleration, `wheelMultiplier: 0.88`, `touchMultiplier: 1.25`), automatically paused during route transitions to prevent scroll jitter.

### Typographic & Scroll Motion
- **SplitText (`SplitText.tsx`):** Splits headlines into overflow-masked `.word` wrappers and `.char` spans that rise (`translateY(115%)`, `blur(4px)` → `0`, `opacity: 1`) over `1.15s var(--ease)` with an `18ms` per-character stagger.
- **ReadStatement (`ReadStatement.tsx`):** Scroll-scrubbed word-by-word reveal transitioning each `.rw` span from `opacity: 0.2` and `blur(1.5px)` to full `opacity: 1` and sharp focus as the reader scrolls through the page.
- **Top Reading Hairline (`App.tsx`):** Fixed `1px` bar at `top: 0` scaled horizontally via `scaleX(ratio)` at `opacity: 0.45` once scrolled past `0.5%`.

---

## Core Components

### Floating Bottom Dock (`.dock`, `Dock.tsx`)
- Fixed centered at `bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px))` (`z-index: 20`).
- **Surface:** `color-mix(in srgb, var(--panel) 86%, transparent)` with `backdrop-filter: blur(12px)`, `1px solid var(--rule)`, and soft elevation (`--shadow-closed` → `--shadow-open`).
- **Morphing Container:** Expands smoothly upward from `10rem` closed to `20rem` open (`min(20rem, calc(100vw - 2rem))` on mobile) using a `0fr → 1fr` CSS grid drawer (`.dock-panel`).
- **Trigger:** Displays current page label with vertical blur-swap (`AnimatePresence`) and a monospace `+` icon that rotates `90deg` on hover and `45deg` when open.
- **Navigation List:** Spring-animated rows (`stiffness: 360, damping: 28, mass: 0.75`) staggered from bottom to top, dimmed siblings on hover (`opacity: 0.4`), a gliding `layoutId="dock-marker"` square indicator (`0.4rem`), and keyboard shortcuts `1`–`6` (plus `Escape` to close). Shortcut hints (`<kbd>`) hide below `48rem`.

### Progressive Bottom Blur (`BottomBlur.tsx`)
- Fixed bottom overlay (`z-index: 18`, `pointer-events: none`) spanning `clamp(5rem, 11.5vh, 8rem) + safe-area-inset-bottom`.
- Stacks four `backdrop-filter` layers (`1px`, `2px`, `4px`, `6px`) with progressive linear `mask-image` stops so scrolling text dissolves softly behind the dock.

### Links & Arrows (`.link-ink`)
- Dual-layer bottom background gradient: a resting `1px` `--rule` underline overlaid by a `--ink` underline that sweeps `0% → 100%` width over `.45s var(--ease)` on hover/focus.
- Directional glyphs (`.arrow-r`, `.arrow-l`, `.arrow-ur`) glide `3px` horizontally or `(2px, -2px)` diagonally on hover.

### Form Controls & Buttons
- **Inputs & Textareas (`.editorial-input`, `.editorial-textarea`):** `0px` radius, `var(--panel)` fill, `1px solid var(--rule)` border, `0.875rem 1.125rem` padding, and a `2px` `--ink` bottom rule that draws across on focus.
- **Primary Button (`.editorial-btn`):** Solid `--ink` background with `--bg` text (`Inter`, `500`, `0.9375rem`), `0px` radius.
- **Secondary Button (`.editorial-btn-outline`):** Transparent fill, `1px solid var(--rule)`, `JetBrains Mono` (`0.8125rem`), darkening border and filling `--panel` on hover.

### Interactive Terminal Clip (`.term`, `TerminalClip.tsx`)
- Expandable `grid-template-rows: 0fr → 1fr` drawer embedded beneath the `purgeport` project row (expands on row hover/focus or interactive mode on `ProjectDetail`).
- Styled with `var(--panel)`, `1px solid var(--rule)`, `JetBrains Mono` (`0.875rem / 1.7`), muted prompt/output tokens, and a `1.05s` step-blinking block cursor (`.cur`). Supports live command simulation (`purgeport 3000`, `purgeport all`, `--help`, `--version`).

### Phase Breakdown & Lightbox
- **Phase Rows (`.phase-card`):** Full-width architectural steps separated by `1px solid var(--rule)` top/bottom borders (no cards or shadows) with monospace `Phase 01` badges.
- **Lightbox Modal (`.lightbox-backdrop`):** `rgba(0, 0, 0, .88)` backdrop with `blur(10px)`, sharp framed media (`1px solid var(--rule)`, `--shadow-open`), and keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`).

---

## Elevation & Shadows

Shadows are soft, multi-layered, and strictly reserved for floating surfaces (the Dock, Lightbox media, and incoming page sheets):

- **Light Closed (`--shadow-closed`):** `0 1px 1px rgba(0,0,0,.05), 0 8px 20px -8px rgba(0,0,0,.2)`
- **Light Open (`--shadow-open`):** `0 1px 1px rgba(0,0,0,.05), 0 10px 24px -6px rgba(0,0,0,.16), 0 30px 70px -14px rgba(0,0,0,.3)`
- **Dark Closed:** `0 1px 1px rgba(0,0,0,.4), 0 8px 20px -8px rgba(0,0,0,.65)`
- **Dark Open:** `0 1px 1px rgba(0,0,0,.4), 0 10px 24px -6px rgba(0,0,0,.55), 0 30px 70px -14px rgba(0,0,0,.85)`

---

## Accessibility & Reduced Motion

- **Focus Rings:** Interactive links and buttons receive `outline: 2px solid var(--ink); outline-offset: 4px` on `:focus-visible`.
- **Keyboard Navigation:** Global keys `1`–`6` navigate pages directly (ignored when focus is inside `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable`); `Escape` closes the dock and returns focus to `#dock-trigger`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Disables `.page.entering` / `.page.leaving` animations, `.char` stagger animations, `.cur` blink, and CSS transitions.
  - Wrapped in Framer Motion `<MotionConfig reducedMotion="user">`.
  - Disables Lenis smooth scroll, `SplitText` character motion, `ReadStatement` scroll-blur scrubbing (renders all words at `opacity: 1`), and `TerminalClip` typing delay (renders final output immediately).

---

## Do's and Don'ts

- **Do** keep every corner at `0px` (`rounded-none`)—all cards, buttons, inputs, dock, and square markers share sharp rectangular geometry.
- **Do** use CSS theme variables (`--bg`, `--panel`, `--ink`, `--muted`, `--rule`) so components adapt seamlessly across `light` and `dark` route tones.
- **Do** preserve the typographic roles: `EB Garamond` for display/headings, `Inter` for prose/UI, `JetBrains Mono` for metadata, counts (`tabular-nums`), and shortcuts.
- **Do** use `1px solid var(--rule)` hairlines and generous vertical breathing room rather than stacked boxes.
- **Don't** introduce chromatic accent colors, gradients on buttons/text, or rounded pill badges.
- **Don't** apply heavy borders (`2px+`) or hard offset drop shadows.
- **Don't** bypass `prefers-reduced-motion` checks or omit bottom viewport padding above the floating dock.
