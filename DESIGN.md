# DESIGN.md — Phan Cao Huy Portfolio Design System

High-FPS **Midnight Navy + Electric Cyan → Soft Indigo** cool-analogous architecture pairing luminous `.band-navy` Hero/Stats/Projects/Footer bands with a **2D Transparent Hexagonal Neural Constellation SVG** (`HeroNeuralCore.jsx`) and crisp `#eef4fb` Light Mode / `#07072a` Dark Mode surfaces.

## Typography
- **UI & Headings**: `Be Vietnam Pro` (`400`, `500`, `600`, `700`, `800`) with `tabular-nums` on counters and results.
- **Technical / Shortcuts**: `JetBrains Mono` (`400`, `500`, `600`, `700`) scoped cleanly to `Ctrl+K` keycaps and ordered indices.

## Palette & Surface Alternation
- **Light Mode (Default)**: Cool Ice-Blue `#eef4fb` canvas with `#ffffff` elevated cards, `#0b0c2b` ink, and a smooth cool-analogous gradient `#0a70b8` → `#38bdf8` → `#818cf8` across primary buttons, progress bar, icon squircles, and featured badges, alternating with luminous `.band-navy` (`#080830` / `#05051f`) bands for Hero, Stats (`fx-dark`), 3D Featured Projects stage, and Footer.
- **Dark Mode**: Midnight Navy surfaces (`#07072a` background, `#0d0e3b` cards, `#23266a` borders, `#eef2fb` ink, `#1a82c8` / `#38bdf8` / `#818cf8` accents) revealed with a GPU-accelerated circular `ViewTransition` ripple from the theme toggle button.

## Interactive Mechanics & Locked-60fps Performance
- **GPU-Cached 2D Hexagonal Neural Constellation SVG (`HeroNeuralCore.jsx`)**: Lightweight transparent `520×480` SVG (`1 + 6 + 12 = 19` glowing Cyan–Indigo nodes, 2 static angled dashed ellipses, 4 diagonal synapse accent dots, `ResizeObserver`-cached hover tilt `±7°/±8°`) with zero `<canvas>`, zero `<feGaussianBlur>`, and zero continuous SMIL/CSS idle repaints.
- **Static Grid Canvas + 60fps-Capped Hover Neuron Mesh (`NetworkCanvas.jsx`, `Aurora.jsx`)**: Separates the `44px` spatial grid onto a static one-shot canvas (`gridCanvasRef`), caps animated frames at ~60fps (`15.5ms` gate) with `dpr = 1` and zero-GC pre-allocated edge buckets (`58` max Hero nodes, `38` max Footer nodes), pairs with static `.aurora` radial washes, and removes `position: fixed` full-viewport overlays and `backdrop-filter` blur passes.
- **Zero-JS Scroll Architecture & 3-Tier Dynamic GPU Backgrounds (`Header.jsx`, `BackToTop.jsx`, `PointerGlow.jsx`, `Showroom3D.jsx`, `SectionDecor.jsx`)**: `Header` scrolled state and `BackToTop` visibility run on `IntersectionObserver` sentinels; `PointerGlow` marks `WeakMap` rects dirty lazily on scroll; `Showroom3D` pairs zero-reflow observer-gated `wheel` stepping (`240ms` lock, releasing cleanly at `1/9` and `9/9`) with `data-in-view` paused Cyan–Indigo spotlight/horizon lighting and compact `.sr-floor`; and `#skills` / `#education` add corner hexagonal SVGs and soft radial orbs driven by CSS Scroll-Driven Parallax (`view-timeline` / `animation-range: entry 0% exit 100%`).
- **WebP Asset Pipeline & Pre-Blurred Micro-Backdrops**: Static imagery converted to `.webp` (~75%–85% smaller than source PNGs/JPGs), pairing `64px` pre-blurred backdrops (`milestone-*-bg.webp`) with `loading="lazy"` + `decoding="async"`.
- **Command Palette (`Ctrl+K` / `⌘K`) & Scroll-Spy Header**: Instant keyboard navigation across projects, sections, CV PDF, email copy, theme toggle, and `EN`/`VI` language switch.
