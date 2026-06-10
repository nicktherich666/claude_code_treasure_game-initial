# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:3000 (auto-opens browser)
npm run build     # production build → ./build/
```

No test runner is configured.

## Architecture

Single-page React + TypeScript app built with Vite. All game logic lives in `src/App.tsx` — there is no routing or state management library.

**Game loop (`src/App.tsx`):**
- 3 `Box` objects are created on mount/reset; one is randomly assigned `hasTreasure: true`
- Clicking a closed box calls `openBox()`, which adjusts the score (+100 treasure / -50 skeleton) and sets `gameEnded` when the treasure is found or all boxes are opened
- Animations use `motion` from `motion/react` (Framer Motion v11+ API)

**UI components (`src/components/ui/`):**
- Pre-built shadcn/ui components backed by Radix UI primitives — edit sparingly; these are third-party wrappers
- `src/components/figma/ImageWithFallback.tsx` — image component that renders an inline SVG placeholder on load error

**Assets:**
- Images: `src/assets/` — `treasure_closed.png`, `treasure_opened.png`, `treasure_opened_skeleton.png`, `key.png`
- Audio: `src/audios/` — `chest_open.mp3`, `chest_open_with_evil_laugh.mp3`
- Misc: `src/results/key_hover.png`

**Path alias:** `@` resolves to `./src` (configured in `vite.config.ts`).

**Styling:** Tailwind CSS utility classes only; global base styles in `src/styles/globals.css` and `src/index.css`.

**Custom guidelines:** `src/guidelines/Guidelines.md` is a placeholder — add project-specific AI guidelines there.
