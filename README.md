# Happy Father's Day — Mobile Story Experience

A premium, mobile-first, scroll-driven Father's Day experience built as an interactive short film.

## Tech Stack

- **Next.js 14** (Static Export)
- **TypeScript**
- **GSAP + ScrollTrigger**

## Design

- **Target viewport:** 390 × 844 (iPhone)
- **Color palette:** #000217 (dark) + #FFFFFF (light)
- **No gradients, no accent colors** — pure contrast
- **Hero typography:** Image assets only (no web fonts)

## Story Flow

1. **Happy** — White screen, "Happy" centered
2. **→ Father's** — Dark circle expands from center, reveals "Father's"
3. **→ Day** — White circle expands from center, reveals "Day"
4. **→ 26 Memory Photos** — Horizontal scroll gallery with Polaroid frames
5. **→ Jai Hind, Bye Bye** — Dark circle expands, final message

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

Output goes to `out/` folder (static export).

## Asset Requirements

Place these in `/public/`:

- `happy.png` — Hero title "Happy"
- `fathers.png` — Hero title "Father's"
- `day.png` — Hero title "Day"
- `jai-hind-bye-bye.png` — Ending title
- `photo-1.jpg` through `photo-26.jpg` — Memory gallery photos

## Replacing Photos

Simply replace `photo-1.jpg` through `photo-26.jpg` in the `/public/` folder with your own memories. The gallery will automatically use them.

## Notes

- All animations are scroll-driven (no autoplay)
- Circle transitions originate from exact viewport center (50% 50%)
- Photo 26 sits perfectly straight (0° rotation) for emphasis
- Gallery is pinned — vertical scroll drives horizontal movement
- Optimized for mobile reliability over desktop complexity
