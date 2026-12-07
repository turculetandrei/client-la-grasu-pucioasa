# La Grasu' Pucioasa — pitch demo

A one-page site for **La Grasu' Pucioasa** (Strada Florin Popescu 5, 0722 764 444), built to show the owners what their website could be. It is not affiliated with or approved by the business yet.

- `research.md`: everything found publicly, with sources. **Read §0 first: La Grasu' has 3 locations (Târgoviște, Pucioasa, Fieni) and no website anywhere.**
- `concept.md`: the three directions and why "Nimic nu rămâne în cutie" won.
- `ASSETS.md`: every photo and its source URL.

**Live:** https://la-grasu-pucioasa.vercel.app (Vercel project `la-grasu-pucioasa`, team "Turculet Andrei's projects"). For the owners' presentation: https://la-grasu-pucioasa.vercel.app/?curat

Redeploy: `npx vercel@latest deploy` (preview) or `npx vercel@latest deploy --prod`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build (use this for Lighthouse)
```

Node 20+ (tested on Node 22). Stack: Next.js 16 (App Router) + TypeScript + Tailwind 4, Motion, GSAP ScrollTrigger + Lenis, React Three Fiber + drei.

**Presenting to the owners:** open `/?curat` to hide the purple "de confirmat / placeholder" tags.

## What's on the page

| Section | Notes |
|---|---|
| Hero | Procedural 3D pizza (R3F) with a fat stuffed rim; scrolling pulls a slice out with cheese strings. Static SVG pizza on phones until first touch, on weak devices, and with reduced motion |
| La Grasu | The house pizza, real review quotes, Tibi |
| Marginea (pinned) | Scroll-scrubbed cross-section: dough → 150 g of cheese → fold → wood fire → "+7 lei" |
| Meniu | Tabs (Pizza / Extra / Sosuri), filters, hover preview (desktop) or tap accordion (phone), gram breakdown per pizza |
| 19 minute | Delivery story and promises, flow, "not on Glovo/Wolt/Bolt" note |
| Recenzii | 7 real Google reviews, **verbatim** |
| Vino | Live "deschis acum / închis" (Europe/Bucharest), week hours, map, directions, the other 2 locations |
| Sticky CTA | Phones: bottom bar "Comandă acum" (`tel:`). Desktop: floating button after the hero |

## Placeholders (shown as purple tags on the page)

| Where | What's missing |
|---|---|
| Header | **Official logo**: the red wordmark is a type-only stand-in |
| La Grasu section and menu | **La Grasu pizza: recipe, weight, price** (only known from a review: ham, salami, lots of mozzarella, stuffed crust) |
| Menu | **First page of the menu** (the found page starts at "Per Tutti"), plus drinks and desserts |
| Menu | Diameter / sizes: only one size and the weight are known |

## Must confirm with the owner (also tagged on the page)

1. **Who owns the brand.** Is Pucioasa a work point of PIZZERIA LA GRASU SRL (Târgoviște, CUI 24544280) or a separate franchisee/licensee? Who can approve a website using the name?
2. **Prices for Pucioasa.** Menu prices come from the **Fieni** menu photo. A recent Pucioasa review mentions 38 lei for a pizza, so Pucioasa may be pricier.
3. **Hours.** The site uses 10:00–22:00 daily (Google Maps, Oct 2026). Older listings say 09:00–21:30.
4. **Wood-fired oven in Pucioasa.** A photo on the Pucioasa listing shows one, and the Târgoviște box says "pe vatra cu lemne".
5. **Delivery promises** (all tagged): thermal bag on every order, free delivery in Pucioasa from 30 lei, usually 30–45 min, "arrived burnt or cold? we remake it", cash or card at the door. The first three come from an old (2025) directory listing; the remake promise is new and is our suggestion, given the reviews.
6. **Delivery platforms.** None found. If they join Glovo/Wolt/Bolt, add the links in `Delivery.tsx`.
7. **Reviews.** Quoting customers' public Google reviews is common practice, but the owners should be comfortable with it. The red handwritten notes next to them are clearly ours, and the review text is never edited.

## What we need from them

- [ ] **Logo** (vector: SVG/AI/PDF) and any brand colors or fonts they use, **including the franchise / Târgoviște brand rules, if any**
- [ ] **Full menu** with prices for Pucioasa (both pages, plus drinks and desserts), and the La Grasu recipe
- [ ] **Photos** they own: the La Grasu pizza, the stuffed crust cut open, Tibi at the oven, the (renovated) place, the delivery bag
- [ ] **Delivery details**: area, minimum order, fee, time, payment methods, whether they use thermal bags
- [ ] **Delivery platform links** (if any) and their Facebook/Instagram
- [ ] **Confirmation** of hours, address (nr. 5 vs nr. 15 in old listings), and wood-fired oven
- [ ] **Domain** they'd like (e.g. lagrasu.ro, or a shared one for all 3 locations)

## Quality notes (measured, 2026-10-13)

- **Responsive:** checked at 375, 768, and 1440 px. No horizontal scroll at any width. No console errors.
- **Accessibility:** Lighthouse 100. Visible focus rings, `prefers-reduced-motion` respected (no smooth scroll, no pin, no 3D; the final state of every animation is shown statically).
- **Mobile Lighthouse on the live Vercel deployment** (https://la-grasu-pucioasa.vercel.app, 3 runs): Performance **94–97**, Accessibility 100, Best practices 100, SEO 100. LCP 1.8–2.9 s, TBT 70–170 ms, CLS < 0.01.
  - On localhost the same build scores only 78–83. Downloads there are instant, so Lighthouse sees first paint after all the JS and models it as blocking. Always measure the deployed URL.
- Performance work already done:
  - The 3D pizza is lazy (desktop: idle; phones: first touch), DPR capped at 1.6, render loop paused off-screen.
  - GSAP, ScrollTrigger, and Lenis load on first interaction. ScrollTrigger starts a permanent rAF loop when registered, which cost seconds on throttled phones.
  - Sections hydrate in separate Suspense chunks, below-the-fold sections use `content-visibility`, and the Google Maps embed mounts only when you scroll near it.
  - Noise textures are pre-rendered PNGs instead of SVG filters.

## Project map

```
src/app/            layout (fonts, metadata), page (section order), globals.css (tokens)
src/components/     one file per section + StickyOrder, OpenStatus, WeekHours, MapEmbed
src/components/three/PizzaScene.tsx   the R3F pizza
src/lib/data.ts     ALL content: business info, menu, verbatim reviews → edit here
src/lib/hours.ts    open/closed logic (Europe/Bucharest)
src/lib/idle.ts     interaction/proximity/idle schedulers
src/lib/gsap.ts     on-demand GSAP loader
```
