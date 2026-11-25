export type ArtKind =
  | "watch"
  | "headphones"
  | "earbuds"
  | "speaker"
  | "tote"
  | "backpack"
  | "wallet"
  | "perfume"
  | "candle"
  | "vase"
  | "lamp"
  | "mug"
  | "sunglasses"
  | "sneaker"
  | "tee";

export type CategorySlug =
  | "watches"
  | "audio"
  | "bags"
  | "fragrance"
  | "home"
  | "eyewear"
  | "apparel";

export interface ProductColor {
  name: string;
  hex: string;
  accent?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  popularity: number;
  addedDaysAgo: number;
  badge?: "Bestseller" | "New" | "Limited" | "Sale";
  kind: ArtKind;
  variant?: number;
  backdrop: string;
  colors: ProductColor[];
  sizes?: string[];
  short: string;
  description: string;
  details: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  kind: ArtKind;
  color: ProductColor;
  backdrop: string;
}

export const categories: Category[] = [
  { slug: "watches", name: "Watches", tagline: "Timeless precision", kind: "watch", color: { name: "Gold", hex: "#c9a45c", accent: "#064e3b" }, backdrop: "#eef3ef" },
  { slug: "audio", name: "Audio", tagline: "Sound, refined", kind: "headphones", color: { name: "Sand", hex: "#e8dfd0", accent: "#c9a45c" }, backdrop: "#f4efe6" },
  { slug: "bags", name: "Bags", tagline: "Carry with intent", kind: "tote", color: { name: "Cognac", hex: "#a0623a", accent: "#c9a45c" }, backdrop: "#f6efe7" },
  { slug: "fragrance", name: "Fragrance", tagline: "Signature scents", kind: "perfume", color: { name: "Amber", hex: "#d9a95b", accent: "#c9a45c" }, backdrop: "#f7f1e6" },
  { slug: "home", name: "Home", tagline: "Calm living", kind: "vase", color: { name: "Sage", hex: "#9fb8a5", accent: "#c9a45c" }, backdrop: "#eef3ef" },
  { slug: "eyewear", name: "Eyewear", tagline: "Sun-ready style", kind: "sunglasses", color: { name: "Tortoise", hex: "#6b3f22", accent: "#c9a45c" }, backdrop: "#f3f0ea" },
  { slug: "apparel", name: "Apparel", tagline: "Everyday essentials", kind: "sneaker", color: { name: "Ivory", hex: "#f5f2ea", accent: "#064e3b" }, backdrop: "#ecf3ef" },
];

export const products: Product[] = [
  {
    id: "p01",
    slug: "aurelia-chronograph-watch",
    name: "Aurelia Chronograph",
    category: "watches",
    price: 349,
    compareAt: 429,
    rating: 4.9,
    reviews: 312,
    popularity: 98,
    addedDaysAgo: 40,
    badge: "Bestseller",
    kind: "watch",
    variant: 0,
    backdrop: "#eef3ef",
    colors: [
      { name: "Emerald & Gold", hex: "#c9a45c", accent: "#064e3b" },
      { name: "Midnight & Steel", hex: "#c7ccd1", accent: "#16223a" },
      { name: "Ivory & Rose", hex: "#d8a48f", accent: "#f5efe4" },
    ],
    short: "Sapphire crystal chronograph with an emerald sunray dial.",
    description:
      "The Aurelia Chronograph pairs a 40mm brushed-gold case with a deep emerald sunray dial that shifts with the light. Japanese quartz movement, scratch-resistant sapphire crystal and a hand-finished Italian leather strap make it an heirloom piece for every day.",
    details: ["40mm 316L stainless steel case", "Sapphire crystal glass", "5 ATM water resistance", "Italian leather strap, quick-release pins", "2-year international warranty"],
  },
  {
    id: "p02",
    slug: "meridian-minimal-watch",
    name: "Meridian Minimal Watch",
    category: "watches",
    price: 219,
    rating: 4.7,
    reviews: 184,
    popularity: 81,
    addedDaysAgo: 6,
    badge: "New",
    kind: "watch",
    variant: 1,
    backdrop: "#f4efe6",
    colors: [
      { name: "Ivory & Gold", hex: "#c9a45c", accent: "#f8f4ea" },
      { name: "Black & Silver", hex: "#c7ccd1", accent: "#151a1f" },
    ],
    short: "Slim 36mm dress watch with a clean, numeral-free face.",
    description:
      "Meridian strips the watch back to what matters. A 6mm slim case, a clean numeral-free dial and a soft mesh bracelet create a piece that slips effortlessly under a cuff and pairs with everything.",
    details: ["36mm case, 6mm thin", "Mineral crystal glass", "3 ATM water resistance", "Adjustable mesh bracelet", "2-year warranty"],
  },
  {
    id: "p03",
    slug: "lumina-studio-headphones",
    name: "Studio Wireless Headphones",
    category: "audio",
    price: 299,
    compareAt: 349,
    rating: 4.8,
    reviews: 526,
    popularity: 96,
    addedDaysAgo: 55,
    badge: "Bestseller",
    kind: "headphones",
    backdrop: "#f4efe6",
    colors: [
      { name: "Sand", hex: "#e8dfd0", accent: "#c9a45c" },
      { name: "Forest", hex: "#1f4d3d", accent: "#c9a45c" },
      { name: "Graphite", hex: "#3a3f44", accent: "#b9bec4" },
    ],
    short: "Adaptive noise cancelling with 40-hour battery life.",
    description:
      "Engineered for long listening sessions, the Studio Wireless headphones combine adaptive noise cancelling, 40mm custom drivers and memory-foam ear cushions wrapped in vegan leather. Up to 40 hours of playback and a 10-minute quick charge for 5 more hours.",
    details: ["Adaptive active noise cancelling", "40-hour battery, USB-C fast charge", "Bluetooth 5.3, multipoint pairing", "Memory-foam cushions", "Includes travel case"],
  },
  {
    id: "p04",
    slug: "echo-wireless-earbuds",
    name: "Echo Wireless Earbuds",
    category: "audio",
    price: 149,
    rating: 4.6,
    reviews: 401,
    popularity: 88,
    addedDaysAgo: 12,
    badge: "New",
    kind: "earbuds",
    backdrop: "#eef3ef",
    colors: [
      { name: "Pearl", hex: "#f5f3ee", accent: "#c9a45c" },
      { name: "Emerald", hex: "#0b5d46", accent: "#c9a45c" },
    ],
    short: "Pocket-sized earbuds with a soft-touch charging case.",
    description:
      "Echo earbuds deliver rich, balanced sound in an ergonomic fit made for all-day wear. The pebble-shaped charging case adds 24 hours of battery and charges wirelessly.",
    details: ["Active noise cancelling", "6h playback, 30h with case", "IPX5 sweat and water resistant", "Wireless charging case", "3 ear-tip sizes included"],
  },
  {
    id: "p05",
    slug: "halo-portable-speaker",
    name: "Halo Portable Speaker",
    category: "audio",
    price: 179,
    compareAt: 199,
    rating: 4.7,
    reviews: 158,
    popularity: 72,
    addedDaysAgo: 70,
    badge: "Sale",
    kind: "speaker",
    backdrop: "#f7f1e6",
    colors: [
      { name: "Moss", hex: "#56735f", accent: "#c9a45c" },
      { name: "Oat", hex: "#e3d9c6", accent: "#a8843d" },
    ],
    short: "360° room-filling sound in a woven fabric shell.",
    description:
      "Halo fills any room with warm 360° sound. A woven fabric shell, brushed-gold top dial and 18-hour battery make it as at home on a bookshelf as it is on a picnic blanket.",
    details: ["360° sound, 30W output", "18-hour battery", "IP67 dust and water proof", "Pair two for stereo", "Recycled fabric shell"],
  },
  {
    id: "p06",
    slug: "verona-leather-tote",
    name: "Verona Leather Tote",
    category: "bags",
    price: 265,
    rating: 4.9,
    reviews: 274,
    popularity: 94,
    addedDaysAgo: 33,
    badge: "Bestseller",
    kind: "tote",
    backdrop: "#f6efe7",
    colors: [
      { name: "Cognac", hex: "#a0623a", accent: "#c9a45c" },
      { name: "Emerald", hex: "#0f5a45", accent: "#c9a45c" },
      { name: "Noir", hex: "#1d1f22", accent: "#c9a45c" },
    ],
    short: "Full-grain leather tote that fits a 15\" laptop.",
    description:
      "Cut from vegetable-tanned full-grain leather that softens beautifully with age, the Verona tote has a padded laptop sleeve, an interior zip pocket and polished gold hardware. Structured enough for the office, relaxed enough for the weekend.",
    details: ["Full-grain vegetable-tanned leather", "Fits 15\" laptops", "Interior zip and slip pockets", "Gold-tone brass hardware", "W 40 × H 30 × D 14 cm"],
  },
  {
    id: "p07",
    slug: "atlas-commuter-backpack",
    name: "Atlas Commuter Backpack",
    category: "bags",
    price: 189,
    rating: 4.7,
    reviews: 203,
    popularity: 79,
    addedDaysAgo: 9,
    badge: "New",
    kind: "backpack",
    backdrop: "#eef3ef",
    colors: [
      { name: "Olive", hex: "#4f5d3a", accent: "#c9a45c" },
      { name: "Charcoal", hex: "#2f3438", accent: "#c9a45c" },
      { name: "Stone", hex: "#cfc6b6", accent: "#a0623a" },
    ],
    short: "Water-resistant daily pack with a hidden laptop vault.",
    description:
      "Atlas is built for the commute and the weekend escape. A water-resistant recycled canvas shell, a padded 16\" laptop vault and a clamshell opening keep everything organised and protected.",
    details: ["Water-resistant recycled canvas", "Padded 16\" laptop compartment", "22L capacity", "Luggage pass-through strap", "Lifetime repair program"],
  },
  {
    id: "p08",
    slug: "slim-leather-cardholder",
    name: "Slim Leather Cardholder",
    category: "bags",
    price: 59,
    rating: 4.8,
    reviews: 389,
    popularity: 85,
    addedDaysAgo: 90,
    kind: "wallet",
    backdrop: "#f7f1e6",
    colors: [
      { name: "Emerald", hex: "#0f5a45", accent: "#c9a45c" },
      { name: "Tan", hex: "#b77d4c", accent: "#c9a45c" },
      { name: "Black", hex: "#1d1f22", accent: "#c9a45c" },
    ],
    short: "Holds 6 cards and folded notes, gold foil monogram.",
    description:
      "A minimalist cardholder hand-stitched from Italian pebble leather. Four card slots and a central pocket hold everything you need, finished with a subtle gold foil emblem.",
    details: ["Italian pebble leather", "4 card slots + center pocket", "RFID-blocking lining", "10 × 7.5 cm", "Complimentary gift box"],
  },
  {
    id: "p09",
    slug: "nuit-dor-eau-de-parfum",
    name: "Nuit d'Or Eau de Parfum",
    category: "fragrance",
    price: 128,
    rating: 4.9,
    reviews: 641,
    popularity: 99,
    addedDaysAgo: 48,
    badge: "Bestseller",
    kind: "perfume",
    variant: 0,
    backdrop: "#f7f1e6",
    colors: [{ name: "Amber", hex: "#d9a95b", accent: "#c9a45c" }],
    sizes: ["30 ml", "50 ml", "100 ml"],
    short: "Warm amber, vanilla and saffron with a cedar base.",
    description:
      "Nuit d'Or opens with saffron and bergamot before settling into a heart of amber and Bulgarian rose. A base of cedar, vanilla and soft musk lingers beautifully into the evening.",
    details: ["Top: saffron, bergamot", "Heart: amber, Bulgarian rose", "Base: cedar, vanilla, musk", "Long-lasting eau de parfum", "Made in Grasse, France"],
  },
  {
    id: "p10",
    slug: "verdant-eau-de-toilette",
    name: "Verdant Eau de Toilette",
    category: "fragrance",
    price: 96,
    rating: 4.6,
    reviews: 217,
    popularity: 74,
    addedDaysAgo: 4,
    badge: "New",
    kind: "perfume",
    variant: 1,
    backdrop: "#eef3ef",
    colors: [{ name: "Green Tea", hex: "#7fae8c", accent: "#c9a45c" }],
    sizes: ["50 ml", "100 ml"],
    short: "Fresh fig leaf, green tea and white musk.",
    description:
      "A bright, airy scent inspired by early-morning gardens. Verdant blends crushed fig leaf and green tea with a clean white-musk base for an effortless everyday freshness.",
    details: ["Top: fig leaf, lemon", "Heart: green tea, jasmine", "Base: white musk, vetiver", "Vegan and cruelty-free", "Recyclable glass bottle"],
  },
  {
    id: "p11",
    slug: "amber-soy-candle",
    name: "Amber & Oud Soy Candle",
    category: "home",
    price: 42,
    rating: 4.8,
    reviews: 512,
    popularity: 90,
    addedDaysAgo: 60,
    kind: "candle",
    backdrop: "#f6efe7",
    colors: [
      { name: "Emerald Glass", hex: "#0f5a45", accent: "#c9a45c" },
      { name: "Amber Glass", hex: "#b7792f", accent: "#c9a45c" },
    ],
    short: "Hand-poured soy wax, 50-hour clean burn.",
    description:
      "Hand-poured in small batches from natural soy wax with a cotton wick. Warm amber and smoky oud notes create a calm, cocooning atmosphere, in a reusable tinted glass vessel.",
    details: ["100% natural soy wax", "Lead-free cotton wick", "Approx. 50-hour burn time", "Reusable glass vessel", "220 g"],
  },
  {
    id: "p12",
    slug: "terra-ceramic-vase",
    name: "Terra Ceramic Vase",
    category: "home",
    price: 78,
    compareAt: 95,
    rating: 4.7,
    reviews: 132,
    popularity: 68,
    addedDaysAgo: 22,
    badge: "Sale",
    kind: "vase",
    backdrop: "#eef3ef",
    colors: [
      { name: "Sage", hex: "#9fb8a5", accent: "#c9a45c" },
      { name: "Sand", hex: "#e3d2b8", accent: "#c9a45c" },
      { name: "Clay", hex: "#c0785a", accent: "#c9a45c" },
    ],
    short: "Hand-thrown stoneware with a matte reactive glaze.",
    description:
      "Each Terra vase is hand-thrown by artisans and finished with a matte reactive glaze, so no two pieces are exactly alike. Beautiful with dried stems or simply on its own.",
    details: ["Hand-thrown stoneware", "Matte reactive glaze", "Watertight interior", "H 28 cm × Ø 16 cm", "Each piece is unique"],
  },
  {
    id: "p13",
    slug: "orb-table-lamp",
    name: "Orb Table Lamp",
    category: "home",
    price: 159,
    rating: 4.8,
    reviews: 96,
    popularity: 66,
    addedDaysAgo: 3,
    badge: "Limited",
    kind: "lamp",
    backdrop: "#f4efe6",
    colors: [
      { name: "Brass", hex: "#c9a45c", accent: "#fff6dd" },
      { name: "Emerald", hex: "#0f5a45", accent: "#fff6dd" },
    ],
    short: "Opal glass globe on a solid brass base.",
    description:
      "A mouth-blown opal glass globe diffuses a soft, even glow, while the solid brass base adds a sculptural touch. Dimmable with a touch-sensitive base.",
    details: ["Mouth-blown opal glass", "Solid brass base", "Touch dimmer, 3 levels", "Warm 2700K LED included", "H 34 cm"],
  },
  {
    id: "p14",
    slug: "stoneware-mug-set",
    name: "Stoneware Mug Set of 2",
    category: "home",
    price: 48,
    rating: 4.6,
    reviews: 221,
    popularity: 70,
    addedDaysAgo: 75,
    kind: "mug",
    backdrop: "#f7f1e6",
    colors: [
      { name: "Speckled Cream", hex: "#efe6d6", accent: "#0f5a45" },
      { name: "Forest", hex: "#2f5d4b", accent: "#e8dcc4" },
    ],
    short: "Two 350 ml speckled stoneware mugs.",
    description:
      "Generous 350 ml mugs with a comfortable handle and a speckled glaze that feels as good as it looks. Dishwasher and microwave safe.",
    details: ["Set of 2, 350 ml each", "Speckled stoneware", "Dishwasher and microwave safe", "Lead-free glaze", "Gift-ready packaging"],
  },
  {
    id: "p15",
    slug: "riviera-sunglasses",
    name: "Riviera Sunglasses",
    category: "eyewear",
    price: 135,
    rating: 4.7,
    reviews: 188,
    popularity: 83,
    addedDaysAgo: 18,
    kind: "sunglasses",
    variant: 0,
    backdrop: "#f3f0ea",
    colors: [
      { name: "Tortoise", hex: "#6b3f22", accent: "#2b4a3c" },
      { name: "Black", hex: "#1c1d1f", accent: "#2a2f35" },
      { name: "Honey", hex: "#c98a3a", accent: "#4a3a22" },
    ],
    short: "Hand-polished acetate with polarised lenses.",
    description:
      "Riviera's softly rounded acetate frame is hand-polished over three days for a deep, glossy finish. Polarised lenses with 100% UV400 protection cut glare without dulling colour.",
    details: ["Italian cellulose acetate", "Polarised, UV400 lenses", "5-barrel hinges", "Includes leather case", "Lens width 50 mm"],
  },
  {
    id: "p16",
    slug: "aviator-classic-sunglasses",
    name: "Aviator Gold Sunglasses",
    category: "eyewear",
    price: 155,
    compareAt: 180,
    rating: 4.8,
    reviews: 143,
    popularity: 77,
    addedDaysAgo: 28,
    badge: "Sale",
    kind: "sunglasses",
    variant: 1,
    backdrop: "#eef3ef",
    colors: [
      { name: "Gold / Green", hex: "#c9a45c", accent: "#2b4a3c" },
      { name: "Silver / Grey", hex: "#b8bcc1", accent: "#3a3f44" },
    ],
    short: "Lightweight titanium aviator with G-15 lenses.",
    description:
      "A modern take on the classic aviator, crafted in lightweight titanium with a gold finish and green G-15 lenses for true-to-life colour.",
    details: ["Titanium frame, 18 g", "G-15 mineral glass lenses", "Adjustable nose pads", "UV400 protection", "Lens width 58 mm"],
  },
  {
    id: "p17",
    slug: "cloudstep-leather-sneaker",
    name: "Cloudstep Leather Sneaker",
    category: "apparel",
    price: 165,
    rating: 4.8,
    reviews: 467,
    popularity: 93,
    addedDaysAgo: 14,
    badge: "Bestseller",
    kind: "sneaker",
    backdrop: "#ecf3ef",
    colors: [
      { name: "Ivory / Emerald", hex: "#f5f2ea", accent: "#0f5a45" },
      { name: "Ivory / Gold", hex: "#f5f2ea", accent: "#c9a45c" },
      { name: "All Black", hex: "#25282b", accent: "#3b3f43" },
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    short: "Minimal leather sneaker on a cushioned sole.",
    description:
      "Crafted from soft full-grain leather on a cushioned natural-rubber sole, Cloudstep is the clean everyday sneaker you'll reach for first. A removable cork footbed molds to your foot over time.",
    details: ["Full-grain leather upper", "Natural rubber cupsole", "Removable cork footbed", "Leather lining", "True to size"],
  },
  {
    id: "p18",
    slug: "essential-organic-tee",
    name: "Essential Organic Tee",
    category: "apparel",
    price: 45,
    rating: 4.6,
    reviews: 358,
    popularity: 87,
    addedDaysAgo: 1,
    badge: "New",
    kind: "tee",
    backdrop: "#f4efe6",
    colors: [
      { name: "Emerald", hex: "#0f5a45", accent: "#c9a45c" },
      { name: "White", hex: "#f7f6f2", accent: "#c9a45c" },
      { name: "Sand", hex: "#d8c7a8", accent: "#0f5a45" },
      { name: "Black", hex: "#222427", accent: "#c9a45c" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    short: "Heavyweight 220 gsm organic cotton, relaxed fit.",
    description:
      "Our everyday tee, made from heavyweight 220 gsm GOTS-certified organic cotton. A relaxed fit, ribbed collar and garment-dyed finish give it a lived-in softness from day one.",
    details: ["100% organic cotton, 220 gsm", "Relaxed fit", "Garment dyed, pre-shrunk", "Ribbed crew neck", "Machine wash cold"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function relatedProducts(product: Product, count = 4) {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = products
    .filter((p) => p.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity);
  return [...same, ...others].slice(0, count);
}

export const bestSellers = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
export const newArrivals = [...products].sort((a, b) => a.addedDaysAgo - b.addedDaysAgo).slice(0, 4);

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export const FREE_SHIPPING_THRESHOLD = 150;
export const SHIPPING_FLAT = 9.95;
export const TAX_RATE = 0.08;

export function searchProducts(query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((p) => {
    const haystack = [p.name, p.category, p.short, p.description, ...p.colors.map((c) => c.name)].join(" ").toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}
