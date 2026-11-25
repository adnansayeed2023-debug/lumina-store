"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { ChevronDown, Search, SlidersHorizontal, X, PackageSearch } from "lucide-react";
import ProductCard, { ProductCardSkeleton } from "@/components/ProductCard";
import { categories, formatPrice, products, searchProducts, type CategorySlug } from "@/lib/products";

const PRICE_CAP = 400;

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
] as const;

type Sort = (typeof sortOptions)[number]["value"];

export default function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get("q") ?? "";
  const category = (params.get("category") ?? "") as CategorySlug | "";
  const sort = (sortOptions.some((o) => o.value === params.get("sort")) ? params.get("sort") : "featured") as Sort;
  const min = Math.max(0, Number(params.get("min")) || 0);
  const max = Math.min(PRICE_CAP, Number(params.get("max")) || PRICE_CAP);

  const [searchText, setSearchText] = useState(q);
  useEffect(() => setSearchText(q), [q]);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    });
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  // Debounced live search
  useEffect(() => {
    if (searchText === q) return;
    const t = window.setTimeout(() => update({ q: searchText.trim() || null }), 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const results = useMemo(() => {
    let list = q ? searchProducts(q) : [...products];
    if (category) list = list.filter((p) => p.category === category);
    list = list.filter((p) => p.price >= min && p.price <= max);
    switch (sort) {
      case "popular":
        list.sort((a, b) => b.popularity - a.popularity);
        break;
      case "newest":
        list.sort((a, b) => a.addedDaysAgo - b.addedDaysAgo);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
    }
    return list;
  }, [q, category, min, max, sort]);

  const activeCat = categories.find((c) => c.slug === category);
  const hasFilters = Boolean(q || category || min > 0 || max < PRICE_CAP);

  const Filters = (
    <div className="space-y-9">
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-muted">Category</p>
        <ul className="mt-4 space-y-1">
          <li>
            <button type="button" onClick={() => update({ category: null })} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${!category ? "bg-emerald-50 font-semibold text-emerald-900" : "text-ink-soft hover:bg-mist"}`} aria-pressed={!category}>
              All products <span className="text-xs text-muted">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button type="button" onClick={() => update({ category: c.slug })} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${category === c.slug ? "bg-emerald-50 font-semibold text-emerald-900" : "text-ink-soft hover:bg-mist"}`} aria-pressed={category === c.slug}>
                {c.name} <span className="text-xs text-muted">{products.filter((p) => p.category === c.slug).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-muted">Price</p>
        <div className="mt-4">
          <label htmlFor="price-max" className="flex items-center justify-between text-sm text-ink-soft">
            <span>Up to</span>
            <span className="font-semibold text-emerald-900">{formatPrice(max)}</span>
          </label>
          <input
            id="price-max"
            type="range"
            min={50}
            max={PRICE_CAP}
            step={10}
            value={max}
            onChange={(e) => update({ max: Number(e.target.value) >= PRICE_CAP ? null : e.target.value })}
            className="mt-3 w-full accent-emerald-800"
          />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-xs text-muted">
              Min ($)
              <input type="number" inputMode="numeric" min={0} max={max} value={min || ""} placeholder="0" onChange={(e) => update({ min: e.target.value && Number(e.target.value) > 0 ? String(Math.min(Number(e.target.value), max)) : null })} className="input mt-1 py-2" />
            </label>
            <label className="text-xs text-muted">
              Max ($)
              <input type="number" inputMode="numeric" min={min} max={PRICE_CAP} value={max >= PRICE_CAP ? "" : max} placeholder={String(PRICE_CAP)} onChange={(e) => update({ max: e.target.value && Number(e.target.value) < PRICE_CAP ? e.target.value : null })} className="input mt-1 py-2" />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { l: "Under $100", min: 0, max: 100 },
              { l: "$100–$200", min: 100, max: 200 },
              { l: "$200+", min: 200, max: PRICE_CAP },
            ].map((r) => {
              const on = min === r.min && max === r.max;
              return (
                <button key={r.l} type="button" aria-pressed={on} onClick={() => update({ min: r.min ? String(r.min) : null, max: r.max < PRICE_CAP ? String(r.max) : null })} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${on ? "border-emerald-800 bg-emerald-900 text-white" : "border-line text-ink-soft hover:border-emerald-700"}`}>
                  {r.l}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {hasFilters && (
        <button type="button" onClick={() => { setSearchText(""); router.replace(pathname, { scroll: false }); }} className="text-sm font-semibold text-emerald-900 underline underline-offset-4 hover:text-emerald-700">
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="container-x py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <Link href="/" className="hover:text-emerald-800">Home</Link> <span aria-hidden>/</span> <span className="text-ink">Shop</span>
            {activeCat && (
              <>
                {" "}<span aria-hidden>/</span> <span className="text-ink">{activeCat.name}</span>
              </>
            )}
          </nav>
          <h1 className="mt-4 font-display text-5xl font-medium leading-none sm:text-6xl">{activeCat ? activeCat.name : q ? "Search results" : "Shop all"}</h1>
          <p className="mt-3 max-w-xl text-ink-soft">
            {activeCat ? `${activeCat.tagline}. ` : ""}Considered design, honest materials and free returns on every order.
          </p>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <button type="button" onClick={() => update({ category: null })} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${!category ? "border-emerald-900 bg-emerald-900 text-white" : "border-line bg-white text-ink-soft hover:border-emerald-700"}`}>
              All
            </button>
            {categories.map((c) => (
              <button key={c.slug} type="button" onClick={() => update({ category: c.slug })} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${category === c.slug ? "border-emerald-900 bg-emerald-900 text-white" : "border-line bg-white text-ink-soft hover:border-emerald-700"}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x py-10 lg:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            <input id="shop-search" type="search" value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search products…" className="input rounded-full pl-11" />
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setFiltersOpen(true)} className="btn btn-outline flex-1 px-4 py-2.5 lg:hidden">
              <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters
            </button>
            <div className="relative flex-1 sm:flex-none">
              <label htmlFor="sort" className="sr-only">Sort products</label>
              <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })} className="input appearance-none rounded-full py-2.5 pl-4 pr-10 font-medium sm:w-56">
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    Sort: {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-28">{Filters}</div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted" aria-live="polite">
              <span>
                Showing <strong className="text-ink">{results.length}</strong> {results.length === 1 ? "product" : "products"}
                {q && (
                  <>
                    {" "}for “<strong className="text-ink">{q}</strong>”
                  </>
                )}
              </span>
              {q && (
                <button type="button" onClick={() => { setSearchText(""); update({ q: null }); }} className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs text-ink-soft hover:bg-line" aria-label="Clear search">
                  {q} <X className="h-3 w-3" aria-hidden />
                </button>
              )}
              {(min > 0 || max < PRICE_CAP) && (
                <button type="button" onClick={() => update({ min: null, max: null })} className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs text-ink-soft hover:bg-line" aria-label="Clear price filter">
                  {formatPrice(min)} – {formatPrice(max)} <X className="h-3 w-3" aria-hidden />
                </button>
              )}
            </div>

            {isPending ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6" role="status" aria-label="Updating results">
                {Array.from({ length: Math.max(3, Math.min(results.length, 6)) }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : results.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
                {results.map((p) => (
                  <div key={p.id} className="animate-fade-up">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-20 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-800">
                  <PackageSearch className="h-7 w-7" aria-hidden />
                </span>
                <p className="mt-5 font-display text-3xl">No products found</p>
                <p className="mt-2 max-w-sm text-sm text-muted">Try a different search term or adjust your filters to see more of the collection.</p>
                <button type="button" onClick={() => { setSearchText(""); router.replace(pathname, { scroll: false }); }} className="btn btn-primary mt-6">
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0 animate-fade-in bg-emerald-950/40 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} aria-label="Close filters" />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] animate-fade-up overflow-y-auto rounded-t-3xl bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-display text-2xl">Filters</p>
              <button type="button" onClick={() => setFiltersOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-mist" aria-label="Close filters">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            {Filters}
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-primary mt-8 w-full">
              Show {results.length} products
            </button>
          </div>
        </div>
      )}
    </>
  );
}
