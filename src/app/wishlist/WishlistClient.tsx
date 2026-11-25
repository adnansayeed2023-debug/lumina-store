"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import ProductCard, { ProductCardSkeleton } from "@/components/ProductCard";
import { getProductById, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function WishlistClient() {
  const { wishlist, ready, addToCart } = useStore();
  const items = wishlist.map(getProductById).filter((p): p is Product => Boolean(p));

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Saved for later</span>
          <h1 className="mt-3 font-display text-5xl font-medium">Your wishlist</h1>
          <p className="mt-2 text-sm text-muted">{ready ? `${items.length} ${items.length === 1 ? "item" : "items"} saved` : "Loading…"}</p>
        </div>
        {ready && items.length > 0 && (
          <button type="button" onClick={() => items.forEach((p) => addToCart(p))} className="btn btn-primary">
            <ShoppingBag className="h-4 w-4" aria-hidden /> Add all to cart
          </button>
        )}
      </div>

      {!ready ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-20 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-800">
            <Heart className="h-9 w-9" strokeWidth={1.5} aria-hidden />
          </span>
          <p className="mt-6 font-display text-3xl">Your wishlist is empty</p>
          <p className="mt-2 max-w-sm text-sm text-muted">Tap the heart on any product to save it here. Your wishlist is kept on this device.</p>
          <Link href="/shop" className="btn btn-primary mt-7">Discover products</Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
