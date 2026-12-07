# La Grasu' Pucioasa — Concept

Grounded in `research.md`. Constraints from the research:
- The brand already exists (3 locations, red one-color box logo, orange/cream menu). We **respect it**: brick red from the box, cream and orange from the menu, no invented logo or mascot.
- No location has a website and none is on a delivery app. **The phone is the whole funnel.** Every section ends close to `tel:+40722764444`.
- The most specific real praise is the **mozzarella-filled crust** ("you'll be happy to eat the whole pizza, leaving no parts behind"), **19-minute delivery**, **price/quantity**, and **Tibi**.
- The main complaints are **burnt pizza** and **no thermal bag**. The site makes concrete promises the owner has to confirm, and never pretends those problems don't exist.

---

## Direction A — "Nimic nu rămâne în cutie" *(chosen)*

The page **is** the pizza box. You open the lid (hero), the pizza is inside, and by the end of the scroll there's nothing left but crumbs and a phone number.

- **Thesis:** At other places you leave the crust. At Grasu' the crust is stuffed with cheese, so the box comes back empty. This is the literal line from a real customer, turned into the brand promise.
- **Hero:** a thick 3D pizza (R3F) with a visibly puffed, cheese-stuffed rim, bleeding off the right edge. As you scroll, one slice pulls away and stretches cheese strings. The headline sits low-left, huge, in a chunky slab like the box logo: **"Nimic nu rămâne în cutie."**
- **Pinned scroll section ("Marginea"):** a giant cross-section of the crust. Scrubbing fills it with 150 g of cheese (a real number from the menu), folds the edge, and slides it into the fire. Four real steps, so the numbering is real.
- **Surfaces:** white box board and **kraft cardboard** (the inside of the box) for the menu, with **marker scribbles** like the notes pizzerias write on lids ("fără ceapă", "Tibi ✓"), a real artifact of the trade.
- **Copy voice:** a friend who knows the place. "E grasă? E. De-aia se cheamă așa."

## Direction B — "Prea mult. Exact cât trebuie."

Everything is a bit too big. Type overflows the viewport, the 3D pizza grows on scroll until it no longer fits the screen, and weights are shown like on a scale (750 g, 170 g mozzarella, 380 g of dough). A "Grasu-metru" gauge rates every pizza.
- Strong and funny, but it can tip into a gimmick. Making the food look oversized also feeds the "too greasy / pâine multă" criticism.

## Direction C — "19 minute de la vatră la ușă"

A delivery-first site: a live clock, a route line from "între gară și autogară" to your street, and the hero as a countdown.
- Delivery is a real strength (one 19-minute review) but also the most criticized area (a 1.5-hour wait, burnt pizza, no thermal bag). Building the whole brand on speed means promising what the reviews say isn't consistent. Too risky as the main idea.

---

## Why A

1. It's built on the **most specific, most-quoted real praise** (the filled crust), not on a generic claim.
2. It turns the **"Margine de cașcaval +7 lei" add-on** into the hero. That is a direct upsell.
3. The pizza-box world is **theirs**: the box is the only branded object they have, and it's how 90% of customers meet them (phone and delivery).
4. It absorbs the best of B (generous scale, real grams, self-irony about "grasă") and C (a "19 minute" block, as a story, not a guarantee).

## Design tokens

| Token | Hex | Role / origin |
|---|---|---|
| `box` | `#FFF9EF` | white box board (page base) |
| `kraft` | `#C89B68` | inside of the box (menu surface) |
| `rosu` | `#B3302A` | box logo red (big solid fields, CTA) |
| `foc` | `#F07A2B` | menu headline orange / oven fire (accents, live states) |
| `cascaval` | `#F4C43F` | melted cheese (the stuffed-crust highlight) |
| `jar` | `#24150D` | charred crust (text, dark section) |

**Type**
- Display: **Alfa Slab One**, a chunky slab like the "Pizzeria LA GRASU" box lettering. Used big and sparingly.
- Body/UI: **Bricolage Grotesque**, characterful but readable, with ș/ț diacritics.
- Annotations: **Caveat**, the marker-on-lid handwriting. Only used for notes, never body text.

**Signature:** the stuffed 3D crust that pulls a cheesy slice, plus the pinned "Marginea" cross-section.

**Not used, on purpose:** gradients, glass cards, emoji icons, Italian flags or checkered cloth, a chef mascot, a centered hero with two buttons.
