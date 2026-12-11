# Monish Saloon — website

Marketing + WhatsApp-booking site for a men's grooming salon in Ayodhya.
Stack: Vite · React 19 · TypeScript (strict-ish, `erasableSyntaxOnly`) · `motion` (motion/react) · oxlint · Prettier · Vitest + Testing Library.

## Commands

| Task                                     | Command                                         |
| ---------------------------------------- | ----------------------------------------------- |
| Dev server                               | `npm run dev`                                   |
| **Full gate (run before saying "done")** | `npm run check` (types → lint → format → tests) |
| Production build                         | `npm run build`                                 |
| Auto-format                              | `npm run format`                                |

## Guardrails (hard rules)

1. **Never claim work is done without `npm run check` passing.** Report failures verbatim.
2. **Animation lives in `src/animation/`.** Components use `Reveal`, `RevealGroup`, `RevealItem` and the variants/easings in `presets.ts`. No ad-hoc durations/easings inline unless a one-off is justified in a comment. Read `.claude/skills/saloon-motion/SKILL.md` before touching any animation.
3. **Only animate `transform`, `opacity`, `clip-path`.** Never width/height/top/left/margin (causes layout jank).
4. **Respect reduced motion.** `<MotionConfig reducedMotion="user">` in `App.tsx` must stay; any CSS animation needs a `prefers-reduced-motion` opt-out in `global.css`.
5. **Import from `motion/react` only** — never `framer-motion` (lint-enforced).
6. **No secrets or phone numbers in source.** The WhatsApp number comes from `VITE_WHATSAPP_NUMBER` (`.env.local`, git-ignored). Never read, print or commit `.env*` files other than `.env.example`.
7. **No `alert()/confirm()/prompt()`, `eval`, `dangerouslySetInnerHTML`.** Surface errors inline (see `Booking.tsx` status region).
8. **User input goes into the WhatsApp URL only through `src/lib/whatsapp.ts`** (single `encodeURIComponent`). Add a test when changing it.
9. **Content lives in `src/data/site.ts`**, not hard-coded in components. Prices/address/hours there are placeholders from the client's original HTML — don't invent real values; flag them.
10. **Accessibility:** semantic elements, labelled form controls, `aria-*` on the menu toggle, visible focus (`:focus-visible` is styled). Don't remove them.
11. **Don't add dependencies** without saying why. One animation lib (`motion`), no UI kits.
12. Keep files small: one section per component; shared UI in `components/`, pure logic in `lib/` with tests.

## Layout

```
src/
  animation/   presets.ts (variants, easing), Reveal.tsx (scroll-in wrappers)
  components/  Hero, Services, Pricing, Feature, Gallery, Booking, Contact, Chrome (header/footer/progress/WA button)
  data/        site.ts — all copy, prices, image URLs, nav
  lib/         whatsapp.ts (+ tests)
  styles/      global.css — design tokens in :root
```

## Open items for the owner

- Real WhatsApp number → `.env.local`.
- Real address, phone, opening hours, prices (Contact cards + pricing note in `site.ts`).
- Replace Unsplash sample photos with the salon's own (`images` in `site.ts`).
