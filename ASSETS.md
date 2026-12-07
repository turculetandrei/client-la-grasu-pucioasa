# Assets

**All photos are temporary demo placeholders.** They are customer photos published on Google Maps, used only to show the owners what the site looks like with their real food. They must be replaced with photos the owners own (or license) before launch.

## Photos used on the site (`public/photos/`)

| File | Used in | What it shows | Source |
|---|---|---|---|
| `pizza-sunca.webp` | "La Grasu" section (polaroid) | Pizza with a puffy rim, on a table at the Pucioasa location | Google Maps, La Grasu Pucioasa listing, customer photo: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SWgmnc06wRPIrOMufKTqtXliPnUbELtR7WhtHsI9JnRxHCZ9fGVpZIks54NNkLvk2tv_SHPia9iC2wxBbp0rVUDaVIAh359PQtAr0voqb9Rtn6fRKIx5jpro12EdoKDBYeE4ae=w900-k-no |
| `pizza-cutie.webp` | Delivery section ("așa ajunge") | Delivered pizza, sliced, in the box | Google Maps, La Grasu Pucioasa listing, customer photo: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QvgQS8vYMYh5jPyY-E-RpRm4Mi9ZsjS5il0rrb_jGICBoXmJGGCCtWHW_HWUbLJp6DCdN9GRT8XGox248L1NEWwai1jN9ZRDK1hsRt-iI6hgMKtU06psgJJwLtgxmvQl8IJPsa=w900-k-no |
| `cuptor-lemne.webp` | Crust story background (oven step) | Brick wood-fired oven with fire and two pizzas | Google Maps, La Grasu Pucioasa listing: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TXB0qj-E8O5BeL0g_wNr1xrxHFiSux-lbTu3jwoh3uVKrx3pBUmjByFVzXeQp22enNsnKrP63DZDuhBPktBx9ijTLOEHNRs86jY7W7etznEFYV7-0GeWYiBIWpUgzp0kyYQ6pz=w900-k-no |

Listing: https://www.google.com/maps/search/La+Grasu+Pucioasa (photos downloaded 2026-10-13, re-encoded to WebP at 900 px max).

## Reference only (not on the site)

| What | Why it matters | Source |
|---|---|---|
| Pizza box with the logo (Târgoviște) | The real logo: red one-color print, pepperoni-pizza emblem, "Pizzeria LA GRASU" banner, tagline "Vă oferă cea mai bună pizza pe vatra cu lemne" | Google Maps, La Grasu Târgoviște listing: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Q6lGl_ETNKpA3yGg1Sf6B7Z9OsXMj84HbbX8NefO9hGPKAXCfWIbJKopWGlbPKhq52lAF0lrwLHFq-qMxl-WhL0X5pDyMPVWYPhU3MHnsnoo5uvr1xbGhunLUNm3o6d2ZaoPc=w900-k-no |
| Menu: pizza page (prices) | Source of all pizza names, weights, ingredients, and prices on the site | Google Maps, La Grasu Fieni listing: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Seo3t9VpvdrWpzcguxFjRFnbPhqB7PYWX9eCVvxooe-5OHtIMZhhII3EENtpKG3HCFdmd1eGay19RwxqhxbehciVxVnUVTePt2rSD4FR45tISFULK9KwJduOVAkLJSAdWTVw6FYa7J5iqe=w900-k-no |
| Menu: "Topping-uri" page | Extras and the "Margine de cașcaval 150 g, 7 lei" stuffed crust | Google Maps, La Grasu Pucioasa listing: https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TmnvgK-yao1upGGUzN3UCFT9FgTCbyykXUxOKk0dbCZrI7lv6DMQwfniYYcoj6Z2Tsz6at1p-NXaGC6uGJ7G9icTUOjpvrLpK_oPVRGxcBDkAke0ev1XyeBQHwpq8wcUCCs6lIkeKtBFk=w900-k-no |

## Made for this demo (ours, free to keep)

| Asset | Notes |
|---|---|
| 3D pizza (`src/components/three/PizzaScene.tsx`) | Fully procedural (Three.js geometry and canvas textures). No models, no HDRs, no external downloads |
| SVG pizza fallback (`src/components/hero/PizzaFallback.tsx`) | Hand-built SVG in the same pose as the 3D pizza |
| Crust cross-section (`src/components/CrustStory.tsx`) | Inline SVG, morphed by GSAP |
| `public/grain.png`, `public/kraft.png` | Generated noise tiles (box-board grain, cardboard fibre) |
| Wordmark (`src/components/Wordmark.tsx`) | **Type-only stand-in, not the logo.** Replace it with the official vector logo |

## Fonts (Google Fonts, OFL, self-hosted by `next/font`)
- **Alfa Slab One**: display. Chosen because it echoes the slab lettering on the La Grasu box
- **Bricolage Grotesque**: body/UI
- **Caveat**: marker-on-the-lid annotations
