"use client";

import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function OrderTotals({ shippingOverride }: { shippingOverride?: number }) {
  const { subtotal, discount, promo, shipping, tax, total } = useStore();
  const ship = shippingOverride ?? shipping;
  const grand = total - shipping + ship;
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Subtotal</dt>
        <dd className="font-semibold text-ink">{formatPrice(subtotal)}</dd>
      </div>
      {discount > 0 && (
        <div className="flex justify-between text-emerald-800">
          <dt>Discount ({promo?.code})</dt>
          <dd className="font-semibold">−{formatPrice(discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-muted">Shipping</dt>
        <dd className="font-semibold text-ink">{ship === 0 ? <span className="text-emerald-800">Free</span> : formatPrice(ship)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted">Estimated tax (8%)</dt>
        <dd className="font-semibold text-ink">{formatPrice(tax)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-line pt-4">
        <dt className="font-semibold text-ink">Total</dt>
        <dd className="text-2xl font-bold text-emerald-900">{formatPrice(grand)}</dd>
      </div>
      {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
        <p className="rounded-lg bg-cream px-3 py-2 text-xs text-ink-soft">Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.</p>
      )}
    </dl>
  );
}
