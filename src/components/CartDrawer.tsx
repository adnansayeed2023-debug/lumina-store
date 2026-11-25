"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, Trash2, Truck, X } from "lucide-react";
import ProductArt from "./ProductArt";
import QuantitySelector from "./QuantitySelector";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, subtotal, updateQty, removeFromCart, cartCount } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    setCartOpen(false);
  }, [pathname, setCartOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-[65]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button type="button" className="absolute inset-0 animate-fade-in bg-emerald-950/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-label="Close cart" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-2xl font-medium">
            Your Cart <span className="text-base text-muted">({cartCount})</span>
          </h2>
          <button type="button" onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-mist" aria-label="Close cart">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-800">
              <ShoppingBag className="h-8 w-8" aria-hidden />
            </span>
            <p className="mt-6 font-display text-2xl">Your cart is empty</p>
            <p className="mt-2 text-sm text-muted">Discover pieces made to be lived with.</p>
            <Link href="/shop" className="btn btn-primary mt-6">Start shopping</Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line bg-cream px-6 py-4">
              <p className="flex items-center gap-2 text-sm text-ink-soft">
                <Truck className="h-4 w-4 text-emerald-800" aria-hidden />
                {remaining > 0 ? (
                  <>You&apos;re <strong className="text-emerald-900">{formatPrice(remaining)}</strong> away from free shipping</>
                ) : (
                  <strong className="text-emerald-900">You&apos;ve unlocked free express shipping</strong>
                )}
              </p>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-gold transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {cart.map((line) => {
                const color = line.product.colors.find((c) => c.name === line.color) ?? line.product.colors[0];
                return (
                  <li key={line.key} className="flex gap-4 py-5">
                    <Link href={`/product/${line.product.slug}`} className="h-28 w-[5.6rem] shrink-0 overflow-hidden rounded-xl">
                      <ProductArt kind={line.product.kind} variant={line.product.variant} color={color} backdrop={line.product.backdrop} label={line.product.name} className="h-full w-full" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/product/${line.product.slug}`} className="text-sm font-semibold text-ink hover:text-emerald-800">
                          {line.product.name}
                        </Link>
                        <button type="button" onClick={() => removeFromCart(line.key)} className="-mr-1 rounded-full p-1.5 text-muted transition hover:bg-mist hover:text-[#b4412f]" aria-label={`Remove ${line.product.name}`}>
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">
                        {line.color}
                        {line.size && ` · ${line.size}`}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QuantitySelector size="sm" value={line.qty} onChange={(n) => updateQty(line.key, n)} />
                        <span className="text-sm font-bold text-emerald-900">{formatPrice(line.lineTotal)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-line px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="text-lg font-bold text-ink">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted">Shipping and taxes calculated at checkout.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link href="/cart" className="btn btn-outline">View cart</Link>
                <Link href="/checkout" className="btn btn-primary">Checkout</Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
