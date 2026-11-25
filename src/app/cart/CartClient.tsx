"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock, ShoppingBag, Trash2 } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import ProductCard from "@/components/ProductCard";
import QuantitySelector from "@/components/QuantitySelector";
import OrderTotals from "@/components/OrderTotals";
import PromoCode from "@/components/PromoCode";
import { bestSellers, formatPrice } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function CartClient() {
  const { cart, ready, updateQty, removeFromCart, clearCart, cartCount } = useStore();

  if (!ready) {
    return (
      <div className="container-x py-16" role="status" aria-label="Loading cart">
        <div className="skeleton h-12 w-56 rounded-lg" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">{[0, 1].map((i) => <div key={i} className="skeleton h-36 rounded-2xl" />)}</div>
          <div className="skeleton h-80 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container-x py-16 lg:py-24">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <div className="relative">
            <span className="grid h-28 w-28 place-items-center rounded-full bg-emerald-50 text-emerald-800">
              <ShoppingBag className="h-11 w-11" strokeWidth={1.4} aria-hidden />
            </span>
            <span className="absolute -right-1 top-2 h-5 w-5 rounded-full bg-gold" aria-hidden />
          </div>
          <h1 className="mt-8 font-display text-5xl font-medium">Your cart is empty</h1>
          <p className="mt-3 text-ink-soft">Looks like you haven&apos;t added anything yet. Explore our best sellers and find something you&apos;ll love.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-primary">
              Continue shopping <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/wishlist" className="btn btn-outline">View wishlist</Link>
          </div>
        </div>
        <div className="mt-24">
          <h2 className="mb-8 font-display text-3xl font-medium">Popular right now</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {bestSellers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-5xl font-medium">Shopping cart</h1>
          <p className="mt-2 text-sm text-muted">{cartCount} {cartCount === 1 ? "item" : "items"} in your cart</p>
        </div>
        <button type="button" onClick={clearCart} className="text-sm font-medium text-muted underline underline-offset-4 hover:text-[#b4412f]">
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        <div>
          <div className="hidden grid-cols-[1fr_140px_110px] gap-4 border-b border-line pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted md:grid">
            <span>Product</span>
            <span>Quantity</span>
            <span className="text-right">Total</span>
          </div>
          <ul className="divide-y divide-line">
            {cart.map((line) => {
              const color = line.product.colors.find((c) => c.name === line.color) ?? line.product.colors[0];
              return (
                <li key={line.key} className="grid grid-cols-[auto_1fr] gap-4 py-6 md:grid-cols-[1fr_140px_110px] md:items-center">
                  <div className="col-span-2 flex gap-4 md:col-span-1">
                    <Link href={`/product/${line.product.slug}`} className="h-32 w-[6.4rem] shrink-0 overflow-hidden rounded-xl">
                      <ProductArt kind={line.product.kind} variant={line.product.variant} color={color} backdrop={line.product.backdrop} label={line.product.name} className="h-full w-full" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">{line.product.category}</p>
                      <Link href={`/product/${line.product.slug}`} className="mt-1 font-semibold text-ink hover:text-emerald-800">{line.product.name}</Link>
                      <p className="mt-1 text-sm text-muted">
                        {line.color}
                        {line.size && ` · Size ${line.size}`}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink-soft">{formatPrice(line.product.price)}</p>
                      <div className="mt-auto flex items-center justify-between pt-3 md:hidden">
                        <QuantitySelector size="sm" value={line.qty} onChange={(n) => updateQty(line.key, n)} />
                        <span className="font-bold text-emerald-900">{formatPrice(line.lineTotal)}</span>
                      </div>
                      <button type="button" onClick={() => removeFromCart(line.key)} className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-muted hover:text-[#b4412f]">
                        <Trash2 className="h-3.5 w-3.5" aria-hidden /> Remove
                      </button>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <QuantitySelector size="sm" value={line.qty} onChange={(n) => updateQty(line.key, n)} />
                  </div>
                  <p className="hidden text-right font-bold text-emerald-900 md:block">{formatPrice(line.lineTotal)}</p>
                </li>
              );
            })}
          </ul>
          <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Continue shopping
          </Link>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-cream/60 p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl font-medium">Order summary</h2>
          <div className="mt-6">
            <PromoCode />
          </div>
          <div className="mt-4">
            <OrderTotals />
          </div>
          <Link href="/checkout" className="btn btn-primary mt-6 w-full">
            <Lock className="h-4 w-4" aria-hidden /> Proceed to checkout
          </Link>
          <p className="mt-4 text-center text-xs text-muted">Secure demo checkout. No real payment is taken.</p>
        </aside>
      </div>
    </div>
  );
}
