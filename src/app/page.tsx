import Link from "next/link";
import { ArrowRight, Leaf, RotateCcw, ShieldCheck, Star, Truck, Gem, Quote } from "lucide-react";
import HeroArt from "@/components/HeroArt";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Newsletter from "@/components/Newsletter";
import Stars from "@/components/Stars";
import { bestSellers, categories, newArrivals, products, formatPrice, getProduct } from "@/lib/products";

const perks = [
  { icon: Truck, title: "Free express shipping", text: "On all orders over $150" },
  { icon: RotateCcw, title: "30-day returns", text: "Free, no-questions-asked" },
  { icon: ShieldCheck, title: "Secure checkout", text: "256-bit SSL encryption" },
  { icon: Gem, title: "Crafted to last", text: "2-year quality warranty" },
];

const testimonials = [
  {
    name: "Sophia Bennett",
    location: "London, UK",
    product: "Verona Leather Tote",
    quote: "The leather is unbelievably soft and the stitching is flawless. It arrived in two days, beautifully packaged. It genuinely feels like a luxury-house bag at a fraction of the price.",
  },
  {
    name: "Daniel Okafor",
    location: "Toronto, Canada",
    product: "Aurelia Chronograph",
    quote: "I've had more compliments on this watch in a month than on anything I've ever owned. The emerald dial catches the light perfectly. Customer service was excellent, too.",
  },
  {
    name: "Mei Tanaka",
    location: "Singapore",
    product: "Nuit d'Or Eau de Parfum",
    quote: "Warm, elegant and it lasts all day. Lumina has become my go-to for gifts because everything looks and feels so considered, right down to the box.",
  },
];

export default function HomePage() {
  const hero = getProduct("aurelia-chronograph-watch")!;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <div className="animate-fade-up">
            <span className="eyebrow">Winter Edit 2026</span>
            <h1 className="mt-5 font-display text-[3.2rem] font-medium leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.4rem]">
              Modern essentials,
              <br />
              <em className="font-normal text-emerald-800">thoughtfully</em> made.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              Discover timepieces, leather goods, fragrance and home objects designed to be used every day and loved for years.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary group">
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link href="/collections" className="btn btn-outline">
                Explore Collections
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
              <div>
                <dt className="text-xs text-muted">Customer rating</dt>
                <dd className="mt-1 flex items-center gap-1 font-display text-3xl font-semibold text-ink">
                  4.9 <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Happy customers</dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-ink">50k+</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Countries shipped</dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-ink">40+</dd>
              </div>
            </dl>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(6,46,34,0.45)]">
              <HeroArt className="h-auto w-full" />
            </div>
            <Link
              href={`/product/${hero.slug}`}
              className="absolute -left-3 bottom-8 flex animate-float items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-[0_20px_50px_-20px_rgba(6,46,34,0.45)] backdrop-blur transition hover:-translate-y-1 sm:-left-8"
            >
              <span className="h-14 w-12 overflow-hidden rounded-xl">
                <ProductArt kind={hero.kind} variant={hero.variant} color={hero.colors[0]} backdrop={hero.backdrop} label="" className="h-full w-full" />
              </span>
              <span>
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-dark">Bestseller</span>
                <span className="block text-sm font-semibold text-ink">{hero.name}</span>
                <span className="block text-sm font-bold text-emerald-900">{formatPrice(hero.price)}</span>
              </span>
            </Link>
            <div className="absolute -right-2 top-6 hidden rounded-2xl bg-emerald-950 px-4 py-3 text-white shadow-xl sm:block sm:-right-6">
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">Up to</p>
              <p className="font-display text-3xl leading-none">20% off</p>
              <p className="mt-1 text-[0.7rem] text-emerald-100/70">Winter Edit</p>
            </div>
          </div>
        </div>
      </section>

      {/* PERKS */}
      <section aria-label="Why shop with us" className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-800">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="Shop by category" title="Curated for every moment" href="/collections" linkLabel="All collections" />
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4 lg:gap-6">
          {categories.slice(0, 7).map((cat, i) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            return (
              <Reveal key={cat.slug} delay={i * 60} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
                <Link href={`/shop?category=${cat.slug}`} className="group relative block h-full overflow-hidden rounded-2xl">
                  <div className={i === 0 ? "aspect-[8/5] h-full lg:aspect-auto" : "aspect-[4/5]"}>
                    <ProductArt kind={cat.kind} color={cat.color} backdrop={cat.backdrop} label={cat.name} view={i === 0 ? 2 : 0} className="h-full w-full transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-emerald-950/70 via-emerald-950/20 to-transparent p-4 pt-16 sm:p-5">
                    <div>
                      <p className={`font-display font-medium text-white ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{cat.name}</p>
                      <p className="text-xs text-emerald-50/80">
                        {cat.tagline} · {count} items
                      </p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-emerald-900 transition group-hover:bg-gold">
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={420} className="col-span-2">
            <Link href="/shop" className="group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl bg-emerald-950 p-6 text-white sm:p-8">
              <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/30 transition duration-700 group-hover:scale-110" />
              <div aria-hidden className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
              <p className="relative text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold">{products.length} pieces · 7 categories</p>
              <div className="relative flex items-end justify-between gap-4">
                <p className="font-display text-3xl leading-tight sm:text-4xl">Browse the full<br />collection</p>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-emerald-950 transition group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-mist/60 py-20 lg:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Most loved" title="Best sellers" text="The pieces our community returns to again and again." href="/shop?sort=popular" linkLabel="Shop best sellers" />
          </Reveal>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {bestSellers.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 70}>
                <ProductCard product={p} priority={i < 4} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-[2rem] bg-emerald-950 text-white lg:grid-cols-2">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,164,92,0.25),transparent_45%)]" />
            <div className="relative p-8 sm:p-12 lg:p-16">
              <span className="eyebrow !text-gold">Limited time</span>
              <h2 className="mt-4 font-display text-5xl font-medium leading-[1] sm:text-6xl">
                The Winter Edit
                <br />
                <em className="text-gold-light">15% off</em> sitewide
              </h2>
              <p className="mt-5 max-w-md text-emerald-50/75">
                Layer up on gifting season with our warmest scents, finest leather and timeless watches. Use code
                <span className="mx-1.5 rounded-md border border-gold/50 bg-white/5 px-2 py-0.5 font-mono text-sm font-semibold tracking-wider text-gold-light">WINTER15</span>
                at checkout.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="btn btn-gold">
                  Shop the edit <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/shop?category=fragrance" className="btn border border-white/30 text-white hover:bg-white hover:text-emerald-950">
                  Gift fragrance
                </Link>
              </div>
            </div>
            <div className="relative grid min-h-[320px] grid-cols-2">
              <ProductArt kind="perfume" color={{ name: "Amber", hex: "#d9a95b" }} view={3} label="Nuit d'Or Eau de Parfum" className="h-full w-full" />
              <ProductArt kind="candle" color={{ name: "Emerald", hex: "#0f5a45" }} view={3} label="Amber & Oud Soy Candle" className="h-full w-full" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container-x pb-20 lg:pb-28">
        <Reveal>
          <SectionHeading eyebrow="Just landed" title="New arrivals" text="Fresh designs added this month." href="/shop?sort=newest" linkLabel="View all new in" />
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {newArrivals.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl">
              <ProductArt kind="vase" color={{ name: "Sage", hex: "#9fb8a5" }} backdrop="#eef3ef" view={2} label="Terra ceramic vase" className="aspect-[4/5] h-full w-full" />
            </div>
            <div className="mt-12 overflow-hidden rounded-2xl">
              <ProductArt kind="lamp" color={{ name: "Brass", hex: "#c9a45c", accent: "#fff6dd" }} backdrop="#f4efe6" view={2} label="Orb table lamp" className="aspect-[4/5] h-full w-full" />
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Our philosophy</span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">Fewer, better things.</h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              We partner with small workshops in Italy, Portugal and Japan to make objects with honest materials and quiet details. Every piece is designed in-house, tested for months and built to outlast trends.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Leaf, t: "Responsibly sourced", d: "Vegetable-tanned leather, recycled metals and organic cotton." },
                { icon: Gem, t: "Artisan made", d: "Small-batch production by makers paid fair wages." },
                { icon: ShieldCheck, t: "Guaranteed quality", d: "Every product backed by a 2-year warranty." },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 text-gold-dark">
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="text-sm text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-outline mt-9">
              Read our story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <SectionHeading center eyebrow="Kind words" title="Loved by 50,000+ customers" text="Rated 4.9 out of 5 from over 8,400 verified reviews." />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(6,46,34,0.4)]">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-gold/30" aria-hidden />
                <Stars rating={5} />
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-900 font-display text-lg text-gold-light" aria-hidden>
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block text-xs text-muted">
                      {t.location} · Bought {t.product}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <Reveal>
          <div className="relative mx-auto max-w-[1216px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-cream to-gold-light/50 px-6 py-16 text-center sm:px-12">
            <div aria-hidden className="absolute -left-10 -top-10 h-40 w-40 rounded-full border border-gold/30" />
            <div aria-hidden className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full border border-emerald-700/15" />
            <span className="eyebrow">The Lumina Circle</span>
            <h2 className="mx-auto mt-4 max-w-xl font-display text-4xl font-medium leading-[1.05] sm:text-5xl">Get 10% off your first order</h2>
            <p className="mx-auto mt-4 max-w-md text-ink-soft">Early access to new collections, private sales and stories from our makers, delivered monthly.</p>
            <div className="mt-8">
              <Newsletter />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
