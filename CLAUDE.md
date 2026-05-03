# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static single-file portfolio showcasing NexusAI, an enterprise RAG chatbot for a fuel/energy company.
No build system — all CSS and JavaScript are inline in `nexusai-enterprise.html` (710 lines).

## Viewing locally

```bash
python -m http.server 8000
# then open http://localhost:8000/nexusai-enterprise.html
```

## File structure

Everything lives in `nexusai-enterprise.html`:

| Block | Location |
|---|---|
| CSS custom properties (colour palette, shadows, radii) | `:root` at top of `<style>` |
| Section-specific styles | Named comment blocks inside `<style>` |
| Page sections (in order) | Nav → Hero → Architecture → Demo → Security → Metrics → Tech Stack → Meeting Intelligence → CTA |
| JavaScript | Single `<script>` block at end of `<body>` (lines 655–707) |

## JavaScript internals

- **Scroll animations** — `.anim` elements start paused; an `IntersectionObserver` sets `animationPlayState='running'` when they enter the viewport. Delay variants `.d1`–`.d8` add staggered delays (0.08 s each).
- **Hero counters** — `ctr(elementId, targetValue, suffix, duration)` runs an eased count-up via `requestAnimationFrame`; fired 600 ms after load.
- **Chat engine** — `proc(query)` → appends user bubble → shows typing indicator → 1–1.6 s simulated delay → appends bot bubble → calls `updRet(sources)` to populate the FAISS sidebar.
- **Knowledge base** — `KB` object (line 671): keys are topic strings, values are `{ a: "<html answer>", s: [ { f, sc, t } ] }`. `getR(query)` does keyword matching to pick an entry.
- **Preset queries** — `PQ` (display strings) and `PK` (KB keys) arrays map the six preset buttons to KB entries.

## Adding or editing demo queries

1. Add a new entry to `KB` with a string key, an `a` (HTML answer), and an `s` (sources array).
2. Add corresponding display text to `PQ` and a matching key to `PK`.
3. Add a keyword branch to `getR()` that returns the new `KB` entry.

## Styling conventions

- Colour palette is defined as CSS custom properties on `:root` (`--pri`, `--grn`, `--red`, `--sec`, `--bg`, `--text`, etc.). Edit there rather than in component rules.
- Typography: Plus Jakarta Sans for body/UI, Fira Code for metrics, code snippets, and monospace badges.
- Light theme only (no dark-mode media query exists).
