"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import ProductArt from "./ProductArt";
import { categories, formatPrice, searchProducts } from "@/lib/products";
import { useStore } from "@/lib/store";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/shop?sort=newest", label: "New In" },
  { href: "/about", label: "Our Story" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, ready, setCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchProducts(query).slice(0, 5), [query]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]) && !href.includes("?"));

  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-line bg-white/90 shadow-[0_8px_30px_-20px_rgba(6,46,34,0.25)] backdrop-blur-lg" : "border-transparent bg-white"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" onClick={() => setMenuOpen(true)} className="-ml-2 grid h-10 w-10 place-items-center rounded-full hover:bg-mist" aria-label="Open menu" aria-expanded={menuOpen}>
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative py-2 text-sm font-medium transition hover:text-emerald-800 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${isActive(item.href) ? "text-emerald-900 after:scale-x-100" : "text-ink-soft after:scale-x-0"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={() => setSearchOpen((v) => !v)} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-mist" aria-label="Search products" aria-expanded={searchOpen}>
            <Search className="h-5 w-5" aria-hidden />
          </button>
          <Link href="/wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full transition hover:bg-mist sm:grid" aria-label={`Wishlist, ${ready ? wishlist.length : 0} items`}>
            <Heart className="h-5 w-5" aria-hidden />
            {ready && wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[0.62rem] font-bold text-emerald-950">{wishlist.length}</span>
            )}
          </Link>
          <button type="button" onClick={() => setCartOpen(true)} className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-mist" aria-label={`Open cart, ${ready ? cartCount : 0} items`}>
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {ready && cartCount > 0 && (
              <span key={cartCount} className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] animate-toast-in place-items-center rounded-full bg-emerald-800 px-1 text-[0.62rem] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search panel */}
      {searchOpen && (
        <div className="absolute inset-x-0 top-full animate-fade-in border-b border-line bg-white shadow-[0_30px_60px_-30px_rgba(6,46,34,0.35)]">
          <div className="container-x py-6">
            <form onSubmit={submitSearch} role="search" className="relative">
              <label htmlFor="site-search" className="sr-only">Search products</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
              <input
                id="site-search"
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search watches, bags, fragrance…"
                className="input h-14 rounded-full pl-12 pr-28 text-base"
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary absolute right-1.5 top-1/2 -translate-y-1/2 px-5 py-2.5">
                Search
              </button>
            </form>
            {query.trim() ? (
              <div className="mt-4">
                {results.length ? (
                  <ul className="divide-y divide-line">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link href={`/product/${p.slug}`} className="flex items-center gap-4 rounded-xl px-2 py-2.5 transition hover:bg-mist">
                          <span className="h-14 w-12 shrink-0 overflow-hidden rounded-lg">
                            <ProductArt kind={p.kind} variant={p.variant} color={p.colors[0]} backdrop={p.backdrop} label="" className="h-full w-full" />
                          </span>
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-ink">{p.name}</span>
                            <span className="block text-xs capitalize text-muted">{p.category}</span>
                          </span>
                          <span className="text-sm font-semibold text-emerald-900">{formatPrice(p.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-4 text-sm text-muted">No products match “{query}”. Try “watch” or “leather”.</p>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="mr-1 text-muted">Popular:</span>
                {["Watch", "Leather", "Perfume", "Headphones", "Candle"].map((t) => (
                  <button key={t} type="button" onClick={() => setQuery(t)} className="rounded-full border border-line px-3.5 py-1.5 text-ink-soft transition hover:border-emerald-700 hover:text-emerald-800">
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 animate-fade-in bg-emerald-950/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
          <div className="relative flex h-full w-[86%] max-w-sm animate-[slide-in-left_0.35s_cubic-bezier(0.22,1,0.36,1)_both] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button type="button" onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-mist" aria-label="Close menu">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center justify-between rounded-xl px-3 py-3 font-display text-2xl text-ink transition hover:bg-mist">
                      {item.label}
                      <ArrowRight className="h-4 w-4 text-gold" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 px-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-muted">Categories</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/shop?category=${c.slug}`} className="block rounded-xl bg-mist px-3 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-emerald-50 hover:text-emerald-900">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
              <Link href="/wishlist" className="btn btn-outline px-3">
                <Heart className="h-4 w-4" aria-hidden /> Wishlist {ready && wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
              <Link href="/cart" className="btn btn-primary px-3">
                <ShoppingBag className="h-4 w-4" aria-hidden /> Cart {ready && cartCount > 0 && `(${cartCount})`}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
