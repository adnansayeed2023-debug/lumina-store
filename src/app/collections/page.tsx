import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import Reveal from "@/components/Reveal";
import { categories, formatPrice, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Lumina Store collections: watches, audio, bags, fragrance, home, eyewear and apparel.",
};

export default function CollectionsPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-14 text-center lg:py-20">
          <span className="eyebrow justify-center">Collections</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] sm:text-7xl">Seven collections, one considered point of view.</h1>
          <p className="mx-auto mt-5 max-w-xl text-ink-soft">From the watch on your wrist to the candle on your shelf, every Lumina piece is designed to work beautifully together.</p>
        </div>
      </section>
      <section className="container-x space-y-6 py-16 lg:space-y-10 lg:py-24">
        {categories.map((cat, i) => {
          const items = products.filter((p) => p.category === cat.slug);
          const from = Math.min(...items.map((p) => p.price));
          return (
            <Reveal key={cat.slug}>
              <div className={`grid overflow-hidden rounded-[2rem] border border-line bg-white md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Link href={`/shop?category=${cat.slug}`} className="group block overflow-hidden" aria-label={`Shop ${cat.name}`}>
                  <ProductArt kind={cat.kind} color={cat.color} backdrop={cat.backdrop} view={2} label={`${cat.name} collection`} className="aspect-[4/3] h-full w-full transition duration-700 group-hover:scale-105 md:aspect-auto" />
                </Link>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">0{i + 1} · {cat.tagline}</p>
                  <h2 className="mt-3 font-display text-5xl font-medium">{cat.name}</h2>
                  <ul className="mt-6 space-y-2 text-sm">
                    {items.map((p) => (
                      <li key={p.id}>
                        <Link href={`/product/${p.slug}`} className="flex items-center justify-between border-b border-line py-2 text-ink-soft transition hover:text-emerald-800">
                          {p.name}
                          <span className="font-semibold text-ink">{formatPrice(p.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center gap-4">
                    <Link href={`/shop?category=${cat.slug}`} className="btn btn-primary">
                      Shop {cat.name} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <span className="text-sm text-muted">From {formatPrice(from)}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>
    </>
  );
}
