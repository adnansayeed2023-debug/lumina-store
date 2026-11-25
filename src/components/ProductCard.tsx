"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import ProductArt from "./ProductArt";
import Stars from "./Stars";
import { formatPrice, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

const badgeStyle: Record<string, string> = {
  Bestseller: "bg-emerald-900 text-white",
  New: "bg-white text-emerald-900",
  Limited: "bg-gold text-emerald-950",
  Sale: "bg-[#b4412f] text-white",
};

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart, toggleWishlist, isWishlisted, ready } = useStore();
  const saved = ready && isWishlisted(product.id);
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  return (
    <article className="group relative flex flex-col" data-priority={priority || undefined}>
      <div className="relative overflow-hidden rounded-2xl bg-mist">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="block">
          <div className="relative aspect-[4/5]">
            <ProductArt
              kind={product.kind}
              variant={product.variant}
              color={product.colors[0]}
              backdrop={product.backdrop}
              label={product.name}
              className="absolute inset-0 h-full w-full transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
            />
            <ProductArt
              kind={product.kind}
              variant={product.variant}
              color={product.colors[1] ?? product.colors[0]}
              backdrop={product.backdrop}
              view={2}
              label=""
              className="absolute inset-0 h-full w-full scale-[1.04] opacity-0 transition duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          </div>
        </Link>

        {product.badge && (
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] shadow-sm ${badgeStyle[product.badge]}`}>
            {product.badge === "Sale" && discount ? `-${discount}%` : product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110 ${saved ? "text-[#b4412f]" : "text-ink"}`}
        >
          <Heart className={`h-[18px] w-[18px] ${saved ? "fill-current" : ""}`} aria-hidden />
        </button>

        <div className="absolute inset-x-3 bottom-3 translate-y-0 opacity-100 transition duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-950/95 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-emerald-800"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            Quick add
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">{product.category}</p>
          <div className="flex items-center gap-1" aria-label={`${product.colors.length} colours`}>
            {product.colors.slice(0, 4).map((c) => (
              <span key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-black/10" style={{ background: c.accent && product.kind === "watch" ? c.accent : c.hex }} />
            ))}
          </div>
        </div>
        <h3 className="mt-1.5 text-[0.98rem] font-semibold text-ink">
          <Link href={`/product/${product.slug}`} className="transition hover:text-emerald-800">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-muted">
          <Stars rating={product.rating} size="h-3 w-3" />
          <span>
            {product.rating} ({product.reviews})
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold text-emerald-900">{formatPrice(product.price)}</span>
          {product.compareAt && <span className="text-sm text-muted line-through">{formatPrice(product.compareAt)}</span>}
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton aspect-[4/5] rounded-2xl" />
      <div className="skeleton mt-4 h-3 w-1/3 rounded" />
      <div className="skeleton mt-3 h-4 w-3/4 rounded" />
      <div className="skeleton mt-3 h-4 w-1/4 rounded" />
    </div>
  );
}
