// All facts here come from research.md. Anything marked `confirm: true`
// or containing [PLACEHOLDER] must be validated with the owner.

export const business = {
  name: "La Grasu'",
  town: "Pucioasa",
  address: "Strada Florin Popescu 5",
  postal: "135400 Pucioasa, Dâmbovița",
  landmark: "între gară și autogară",
  phoneDisplay: "0722 764 444",
  phoneHref: "tel:+40722764444",
  googleRating: 4.1,
  googleReviews: 58,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=La+Grasu+Pucioasa+Strada+Florin+Popescu+5",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=La+Grasu+Pucioasa,+Strada+Florin+Popescu+5,+135400+Pucioasa",
  mapEmbed:
    "https://www.google.com/maps?q=La+Grasu+Pucioasa,+Strada+Florin+Popescu+5,+135400+Pucioasa&z=16&output=embed",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=La+Grasu+Pucioasa",
  facebook: "https://www.facebook.com/lagrasupucioasa/",
  // Google Maps, Oct 2026: every day 10:00–22:00. Older listings disagree → confirm.
  hours: { open: 10, close: 22 },
};

export const otherLocations = [
  { town: "Târgoviște", address: "Str. Tudor Vladimirescu 19", phoneDisplay: "0723 142 666", phoneHref: "tel:+40723142666", note: "aici a început totul" },
  { town: "Fieni", address: "Strada Republicii 39", phoneDisplay: "0741 272 717", phoneHref: "tel:+40741272717", note: "cel mai nou Grasu'" },
];

export type Ingredient = { name: string; grams?: number };
export type Pizza = {
  id: string;
  name: string;
  weight?: number;
  price?: number;
  ingredients: Ingredient[];
  tags?: string[];
  placeholder?: boolean;
};

const palina: Ingredient = { name: "palină", grams: 380 };
const sos: Ingredient = { name: "sos de roșii", grams: 20 };
const mozz: Ingredient = { name: "mozzarella", grams: 170 };

// Source: menu photo on the Google Maps listing of La Grasu' Fieni (same brand menu).
export const pizzas: Pizza[] = [
  {
    id: "la-grasu",
    name: "La Grasu",
    ingredients: [{ name: "șuncă" }, { name: "salam" }, { name: "mozzarella din belșug" }, { name: "margine umplută cu cașcaval" }],
    tags: ["a casei"],
    placeholder: true,
  },
  { id: "per-tutti", name: "Per Tutti", weight: 750, price: 35, ingredients: [palina, sos, mozz, { name: "șuncă", grams: 80 }, { name: "cârnați", grams: 20 }, { name: "ciuperci", grams: 20 }, { name: "ardei", grams: 20 }, { name: "roșii", grams: 20 }, { name: "măsline", grams: 20 }] },
  { id: "maestro", name: "Maestro", weight: 750, price: 35, ingredients: [palina, sos, mozz, { name: "șuncă", grams: 80 }, { name: "gorgonzola", grams: 50 }, { name: "roșii", grams: 50 }] },
  { id: "diavola", name: "Diavola", weight: 650, price: 33, ingredients: [palina, sos, mozz, { name: "salam uscat", grams: 80 }, { name: "chili", grams: 10 }], tags: ["iute"] },
  { id: "salami", name: "Salami", weight: 650, price: 33, ingredients: [palina, sos, mozz, { name: "salam uscat", grams: 80 }] },
  { id: "prima-vera", name: "Prima Vera", weight: 750, price: 33, ingredients: [palina, sos, mozz, { name: "ciuperci", grams: 30 }, { name: "măsline", grams: 30 }, { name: "porumb", grams: 30 }, { name: "ardei", grams: 30 }, { name: "roșii", grams: 30 }, { name: "ceapă", grams: 30 }, { name: "oregano", grams: 10 }], tags: ["fără carne"] },
  { id: "tropicala", name: "Tropicala", weight: 750, price: 34, ingredients: [palina, sos, mozz, { name: "șuncă", grams: 80 }, { name: "ananas", grams: 70 }, { name: "porumb", grams: 30 }] },
  { id: "margherita", name: "Margherita", weight: 600, price: 32, ingredients: [palina, sos, mozz, { name: "roșii", grams: 30 }, { name: "oregano", grams: 10 }], tags: ["fără carne"] },
  { id: "calzzone", name: "Calzzone", weight: 750, price: 35, ingredients: [palina, mozz, { name: "șuncă", grams: 80 }, { name: "ciuperci", grams: 30 }, { name: "roșii", grams: 30 }, { name: "gorgonzola", grams: 30 }, { name: "parmesan", grams: 10 }], tags: ["închisă"] },
  { id: "siciliana", name: "Siciliana", weight: 750, price: 33, ingredients: [palina, sos, mozz, { name: "salam uscat", grams: 30 }, { name: "gorgonzola", grams: 30 }, { name: "chilli", grams: 10 }, { name: "măsline", grams: 30 }], tags: ["iute"] },
  { id: "tonno", name: "Tonno", weight: 750, price: 35, ingredients: [palina, sos, mozz, { name: "ton", grams: 100 }, { name: "ceapă", grams: 20 }, { name: "ardei", grams: 20 }, { name: "roșii", grams: 20 }, { name: "măsline", grams: 20 }] },
  { id: "venetiana", name: "Venetiana", weight: 750, price: 35, ingredients: [palina, sos, mozz, { name: "șuncă", grams: 80 }, { name: "cârnăciori", grams: 30 }, { name: "măsline", grams: 40 }, { name: "ceapă", grams: 30 }] },
  { id: "post", name: "Pizza de Post", weight: 750, price: 33, ingredients: [palina, sos, { name: "cașcaval vegetal", grams: 170 }, { name: "ciuperci", grams: 40 }, { name: "ardei", grams: 30 }, { name: "măsline", grams: 40 }, { name: "porumb", grams: 30 }, { name: "roșii", grams: 30 }, { name: "oregano", grams: 10 }], tags: ["de post"] },
];

export type Extra = { name: string; grams: number; price: number; star?: boolean };
// Source: "TOPPING-URI" menu page (Pucioasa + Fieni Google Maps photos).
export const extras: Extra[] = [
  { name: "Margine de cașcaval", grams: 150, price: 7, star: true },
  { name: "Șuncă", grams: 50, price: 3 },
  { name: "Salam uscat", grams: 50, price: 4 },
  { name: "Cârnați", grams: 50, price: 3 },
  { name: "Piept de pui", grams: 50, price: 4 },
  { name: "Bacon", grams: 50, price: 4 },
  { name: "Pastramă de pui", grams: 50, price: 4 },
  { name: "Kaizer", grams: 50, price: 4 },
  { name: "Gorgonzola", grams: 30, price: 3 },
  { name: "Parmezan", grams: 30, price: 3 },
  { name: "Mozzarella", grams: 30, price: 3 },
  { name: "Ciuperci", grams: 60, price: 3 },
  { name: "Ardei", grams: 30, price: 3 },
  { name: "Măsline", grams: 30, price: 3 },
  { name: "Roșii", grams: 30, price: 2 },
  { name: "Ceapă", grams: 30, price: 2 },
  { name: "Porumb", grams: 30, price: 3 },
];

export const sauces: Extra[] = [
  { name: "Sos roșu / ketchup (dulce sau picant)", grams: 80, price: 4 },
  { name: "Sos alb", grams: 80, price: 4 },
];

export type Review = {
  author: string;
  stars: number;
  when: string;
  text: string;
  lang?: "en";
  reply?: string; // our cheeky marker note, clearly ours, never edits the review
};

// Verbatim Google Maps reviews (see research.md §4). DO NOT EDIT THE TEXT.
export const reviews: Review[] = [
  {
    author: "Zaz Z.",
    stars: 5,
    when: "acum un an",
    lang: "en",
    text: `I ordered 1 pizza "La Grasu" for my girlfriend and me. We recommend it. The overall ratio between price, quality and quantity is very good. We both enjoyed it, ate half-half, also spared a slice for the close future :D Fast delivery, pizza ready & delivered in 19 mins at my door in a wednesday night. The mozzarella-filled crust is great, thanks to it you'll be happy to eat the whole pizza, leaving no parts behind. If you're hungry and look to share with someone -> a pizza filled with plenty of ham, salami, mozzarella -> this specialty pizza "La Grasu" is a top option. Thank you for the great food and service! :)`,
    reply: "a scris-o în engleză, a mâncat-o în română",
  },
  {
    author: "Dragomir Edward",
    stars: 5,
    when: "acum un an",
    text: "Sunt client de cand s-a deschis Pizza Grasu in oraș...de data asta pizza a fost top, pizzerul Tibi a facut o pizza excelentă..s-a simțit imediat diferenta ca este altceva pana si la modul cum era intins blatul, am sunat la pizzerie sa intrebam cine este autorul!!Continuați asa ca este ce trebuie!Chiar recomand !!!",
    reply: "Tibi, ai fan club",
  },
  {
    author: "Iulian Vaduva",
    stars: 5,
    when: "acum 3 ani",
    text: `Am comandat o pizza "La Grasu". Foarte bună. La fel ca cea pregătită în Târgoviște.\nComanda am făcut-o telefonic.\nAngajații sunt ok, politicoși, seviabili. (11.09.2023) Nimic de reproșat, din contra, mi-au dat lămuri în legătură cu prepararea pizzei și cu livrarea, în cazul în care vreau să fac comanda pentru acasă.\nSper ca rețeta sa nu se schimbe, cum din păcate se întâmplă pe la noi........`,
  },
  {
    author: "Cristian R.",
    stars: 4,
    when: "acum 2 ani",
    text: "Livrare prompta. Pizza e ok, puțin cam grasă pentru gustul meu, dar merge",
    reply: "e în nume, Cristian",
  },
  {
    author: "Andrei Cosmin",
    stars: 5,
    when: "acum 3 ani",
    text: "De 3 ori am comandat de la ei, de 3 ori pizza a fost super👌👍 Preturile sunt foarte mici, calitatea este excelenta. La cat mai multe comenzi si la cat mai multi clienti satisfacuti 🫡👍",
  },
  {
    author: "Vocea Canalizarii",
    stars: 5,
    when: "acum 3 ani",
    text: "Excelentă! Atenție! Cine dorește pizza cum se prepară în mod italian, cereți / specificați că doriți cu blat subțire, altfel blatul va fi gros și pufos...pe placul românilor (pâine multă)...😁",
    reply: "notat: blat subțire, la cerere",
  },
  {
    author: "anaaa m.",
    stars: 5,
    when: "acum 2 ani",
    text: "La fel de buna ca cea de la Targoviste, seriozitate si preturi accesibile pentru o pizza asa gustoasa",
  },
];
