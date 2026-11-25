"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, ChevronDown, Heart, Loader2, RotateCcw, Share2, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import QuantitySelector from "@/components/QuantitySelector";
import Stars from "@/components/Stars";
import { categories, formatPrice, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

const views = [
  { view: 0, label: "Studio view" },
  { view: 1, label: "Close-up detail" },
  { view: 2, label: "Lifestyle view" },
  { view: 3, label: "Editorial view" },
];

export default function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, ready, toast } = useStore();
  const [active, setActive] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [open, setOpen] = useState<string | null>("details");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const color = product.colors[colorIdx];
  const saved = ready && isWishlisted(product.id);
  const category = categories.find((c) => c.slug === product.category);
  const needsSize = Boolean(product.sizes?.length);

  const validate = () => {
    if (needsSize && !size) {
      setSizeError(true);
      document.getElementById("size-group")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!validate()) return;
    setAdding(true);
    window.setTimeout(() => {
      addToCart(product, { color: color.name, size, qty });
      setAdding(false);
    }, 450);
  };

  const handleBuyNow = () => {
    if (!validate()) return;
    addToCart(product, { color: color.name, size, qty });
    router.push("/checkout");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast({ kind: "success", title: "Link copied", description: "Share it with someone special." });
    } catch {
      /* user cancelled share */
    }
  };

  const sections = [
    { id: "details", title: "Product details", body: <ul className="list-disc space-y-1.5 pl-5">{product.details.map((d) => <li key={d}>{d}</li>)}</ul> },
    { id: "shipping", title: "Shipping & delivery", body: <p>Free express shipping on orders over $150. Standard delivery in 2–4 business days, express next-day available at checkout. Orders ship in recyclable, plastic-free packaging.</p> },
    { id: "returns", title: "Returns & warranty", body: <p>Not quite right? Return unused items within 30 days for a full refund or free exchange. Every product includes our 2-year quality warranty.</p> },
  ];

  return (
    <div className="container-x py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link href="/" className="hover:text-emerald-800">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/shop" className="hover:text-emerald-800">Shop</Link>
        <span aria-hidden>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-emerald-800">{category?.name}</Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row lg:sticky lg:top-28 lg:self-start">
          <div className="flex gap-3 sm:flex-col" role="tablist" aria-label="Product images">
            {views.map((v, i) => (
              <button
                key={v.view}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={v.label}
                onClick={() => setActive(i)}
                className={`h-24 w-[4.8rem] shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 transition sm:h-28 sm:w-[5.6rem] ${active === i ? "ring-emerald-800" : "ring-transparent opacity-70 hover:opacity-100"}`}
              >
                <ProductArt kind={product.kind} variant={product.variant} color={color} backdrop={product.backdrop} view={v.view} label="" className="h-full w-full" />
              </button>
            ))}
          </div>
          <div
            className="relative flex-1 cursor-zoom-in overflow-hidden rounded-3xl bg-mist"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <div className="aspect-[4/5]">
              <ProductArt
                key={`${active}-${colorIdx}`}
                kind={product.kind}
                variant={product.variant}
                color={color}
                backdrop={product.backdrop}
                view={views[active].view}
                label={`${product.name} in ${color.name}, ${views[active].label.toLowerCase()}`}
                className="h-full w-full animate-fade-in transition-transform duration-300 ease-out"
              />
            </div>
            {zoom && (
              <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
                <div
                  className="absolute inset-0"
                  style={{ transform: `scale(1.6)`, transformOrigin: `${zoom.x}% ${zoom.y}%` }}
                >
                  <ProductArt kind={product.kind} variant={product.variant} color={color} backdrop={product.backdrop} view={views[active].view} label="" className="h-full w-full" />
                </div>
              </div>
            )}
            {product.badge && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-emerald-900 shadow-sm">{product.badge}</span>}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-dark">{category?.name}</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm">
            <Stars rating={product.rating} size="h-4 w-4" />
            <span className="font-semibold text-ink">{product.rating}</span>
            <span className="text-muted">· {product.reviews} reviews</span>
          </div>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-emerald-900">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-lg text-muted line-through">{formatPrice(product.compareAt)}</span>
                <span className="rounded-full bg-[#b4412f]/10 px-2.5 py-1 text-xs font-bold text-[#b4412f]">Save {formatPrice(product.compareAt - product.price)}</span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-muted">Tax included. Free shipping over $150.</p>
          <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

          {/* Colours */}
          <fieldset className="mt-8">
            <legend className="text-sm font-semibold text-ink">
              Colour: <span className="font-normal text-muted">{color.name}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(i)}
                  aria-label={c.name}
                  aria-pressed={colorIdx === i}
                  className={`grid h-11 w-11 place-items-center rounded-full ring-2 ring-offset-2 transition ${colorIdx === i ? "ring-emerald-800" : "ring-transparent hover:ring-line"}`}
                >
                  <span className="h-9 w-9 overflow-hidden rounded-full border border-black/10" style={{ background: product.kind === "watch" ? `linear-gradient(135deg, ${c.hex} 50%, ${c.accent} 50%)` : c.hex }} />
                </button>
              ))}
            </div>
          </fieldset>

          {/* Sizes */}
          {product.sizes && (
            <fieldset className="mt-7" id="size-group">
              <legend className="flex w-full items-center justify-between text-sm font-semibold text-ink">
                <span>
                  Size: <span className="font-normal text-muted">{size ?? "Select a size"}</span>
                </span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    className={`min-w-14 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${size === s ? "border-emerald-900 bg-emerald-900 text-white" : "border-line text-ink-soft hover:border-emerald-700"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p className="mt-2 text-sm text-[#b4412f]" role="alert">Please select a size.</p>}
            </fieldset>
          )}

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantitySelector value={qty} onChange={setQty} />
            <button type="button" onClick={handleAdd} disabled={adding} className="btn btn-primary h-12 flex-1">
              {adding ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ShoppingBag className="h-4 w-4" aria-hidden />}
              {adding ? "Adding…" : `Add to Cart · ${formatPrice(product.price * qty)}`}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              className={`grid h-12 w-12 place-items-center rounded-full border transition ${saved ? "border-[#b4412f]/30 bg-[#b4412f]/5 text-[#b4412f]" : "border-line hover:border-emerald-700"}`}
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} aria-hidden />
            </button>
          </div>
          <button type="button" onClick={handleBuyNow} className="btn btn-outline mt-3 h-12 w-full">
            Buy it now
          </button>
          <div className="mt-4 flex items-center justify-between text-sm">
            <p className="flex items-center gap-2 text-emerald-800">
              <Check className="h-4 w-4" aria-hidden /> In stock, ships within 24 hours
            </p>
            <button type="button" onClick={share} className="inline-flex items-center gap-1.5 text-muted hover:text-emerald-800">
              <Share2 className="h-4 w-4" aria-hidden /> Share
            </button>
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-3 rounded-2xl bg-cream p-4 text-center text-xs text-ink-soft">
            <li className="flex flex-col items-center gap-1.5"><Truck className="h-5 w-5 text-emerald-800" aria-hidden />Free shipping over $150</li>
            <li className="flex flex-col items-center gap-1.5"><RotateCcw className="h-5 w-5 text-emerald-800" aria-hidden />30-day returns</li>
            <li className="flex flex-col items-center gap-1.5"><ShieldCheck className="h-5 w-5 text-emerald-800" aria-hidden />2-year warranty</li>
          </ul>

          <div className="mt-8 divide-y divide-line border-y border-line">
            {sections.map((s) => (
              <div key={s.id}>
                <h2>
                  <button type="button" onClick={() => setOpen(open === s.id ? null : s.id)} aria-expanded={open === s.id} aria-controls={`acc-${s.id}`} className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-ink">
                    {s.title}
                    <ChevronDown className={`h-4 w-4 transition-transform ${open === s.id ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                </h2>
                <div id={`acc-${s.id}`} hidden={open !== s.id} className="pb-5 text-sm leading-relaxed text-ink-soft">
                  {s.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
