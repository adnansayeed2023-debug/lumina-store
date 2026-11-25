"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowLeft, Banknote, CheckCircle2, CreditCard, Loader2, Lock, Package, ShoppingBag, Wallet } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import OrderTotals from "@/components/OrderTotals";
import PromoCode from "@/components/PromoCode";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT, type ProductColor } from "@/lib/products";
import { useStore, type CartLine } from "@/lib/store";

type Payment = "card" | "paypal" | "cod";
type ShipMethod = "standard" | "express";

interface FormState {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

const initial: FormState = {
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "United Arab Emirates", "Singapore", "Bangladesh", "India"];

interface PlacedOrder {
  number: string;
  email: string;
  name: string;
  address: string;
  lines: { key: string; name: string; qty: number; total: number; kind: CartLine["product"]["kind"]; variant?: number; color: ProductColor; backdrop: string; detail: string }[];
  total: number;
  payment: Payment;
  ship: ShipMethod;
}

function Field({
  id,
  label,
  error,
  className = "",
  ...props
}: { id: keyof FormState; label: string; error?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs font-semibold text-ink-soft">
        {label}
      </label>
      <input id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-err` : undefined} className="input mt-1.5" {...props} />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-[#b4412f]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutClient() {
  const { cart, ready, total, shipping, subtotal, clearCart } = useStore();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [payment, setPayment] = useState<Payment>("card");
  const [ship, setShip] = useState<ShipMethod>("standard");
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  const standardCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const shipCost = ship === "express" ? 19 : standardCost;

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let v = e.target.value;
    if (k === "cardNumber") v = v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (k === "expiry") v = v.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
    if (k === "cvc") v = v.replace(/\D/g, "").slice(0, 4);
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
    (["firstName", "lastName", "address", "city", "zip"] as const).forEach((k) => {
      if (!form[k].trim()) e[k] = "This field is required.";
    });
    if (payment === "card") {
      if (!form.cardName.trim()) e.cardName = "Enter the name on the card.";
      if (form.cardNumber.replace(/\s/g, "").length !== 16) e.cardNumber = "Card number must be 16 digits.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) e.expiry = "Use MM/YY.";
      if (form.cvc.length < 3) e.cvc = "3–4 digits.";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const placeOrder = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // DEMO ONLY: no payment gateway is connected. Nothing is sent to a server.
    window.setTimeout(() => {
      const number = `LUM-${Date.now().toString().slice(-6)}`;
      setOrder({
        number,
        email: form.email,
        name: `${form.firstName} ${form.lastName}`,
        address: [form.address, form.apartment, form.city, form.state, form.zip, form.country].filter(Boolean).join(", "),
        lines: cart.map((l) => ({
          key: l.key,
          name: l.product.name,
          qty: l.qty,
          total: l.lineTotal,
          kind: l.product.kind,
          variant: l.product.variant,
          color: l.product.colors.find((c) => c.name === l.color) ?? l.product.colors[0],
          backdrop: l.product.backdrop,
          detail: [l.color, l.size].filter(Boolean).join(" · "),
        })),
        total: total - shipping + shipCost,
        payment,
        ship,
      });
      clearCart();
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1600);
  };

  if (order) {
    return (
      <div className="container-x py-14 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <span className="mx-auto grid h-20 w-20 animate-toast-in place-items-center rounded-full bg-emerald-900 text-gold-light shadow-[0_20px_40px_-20px_rgba(6,78,59,0.8)]">
              <CheckCircle2 className="h-10 w-10" aria-hidden />
            </span>
            <p className="eyebrow mt-8 justify-center">Order confirmed</p>
            <h1 className="mt-3 font-display text-5xl font-medium">Thank you, {order.name.split(" ")[0]}!</h1>
            <p className="mt-3 text-ink-soft">
              Your order <strong className="text-ink">{order.number}</strong> has been placed. A confirmation would be sent to <strong className="text-ink">{order.email}</strong>.
            </p>
            <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-gold-light/60 px-4 py-1.5 text-xs font-semibold text-gold-dark">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> Demo order: no payment was processed and nothing will ship.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-line p-6 sm:p-8">
            <ol className="grid grid-cols-3 gap-2 text-center text-xs">
              {["Confirmed", "Packed", "Shipped"].map((s, i) => (
                <li key={s} className="flex flex-col items-center gap-2">
                  <span className={`grid h-9 w-9 place-items-center rounded-full ${i === 0 ? "bg-emerald-900 text-white" : "bg-mist text-muted"}`}>
                    {i === 0 ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : i === 1 ? <Package className="h-4 w-4" aria-hidden /> : <ShoppingBag className="h-4 w-4" aria-hidden />}
                  </span>
                  <span className={i === 0 ? "font-semibold text-emerald-900" : "text-muted"}>{s}</span>
                </li>
              ))}
            </ol>
            <ul className="mt-8 divide-y divide-line border-t border-line">
              {order.lines.map((l) => (
                <li key={l.key} className="flex items-center gap-4 py-4">
                  <span className="h-16 w-[3.2rem] shrink-0 overflow-hidden rounded-lg">
                    <ProductArt kind={l.kind} variant={l.variant} color={l.color} backdrop={l.backdrop} label={l.name} className="h-full w-full" />
                  </span>
                  <span className="flex-1 text-sm">
                    <span className="block font-semibold text-ink">{l.name}</span>
                    <span className="block text-xs text-muted">
                      {l.detail} · Qty {l.qty}
                    </span>
                  </span>
                  <span className="text-sm font-semibold">{formatPrice(l.total)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Shipping to</p>
                <p className="mt-2 text-ink-soft">{order.name}<br />{order.address}</p>
                <p className="mt-2 text-ink-soft">{order.ship === "express" ? "Express, next business day" : "Standard, 2–4 business days"}</p>
              </div>
              <div className="sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Total paid (demo)</p>
                <p className="mt-2 font-display text-4xl text-emerald-900">{formatPrice(order.total)}</p>
                <p className="mt-1 text-xs capitalize text-muted">{order.payment === "cod" ? "Cash on delivery" : order.payment === "paypal" ? "PayPal" : "Credit card"}</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-primary">Continue shopping</Link>
            <Link href="/" className="btn btn-outline">Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_420px]" role="status" aria-label="Loading checkout">
        <div className="skeleton h-[600px] rounded-3xl" />
        <div className="skeleton h-96 rounded-3xl" />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <span className="grid h-24 w-24 place-items-center rounded-full bg-emerald-50 text-emerald-800">
          <ShoppingBag className="h-10 w-10" strokeWidth={1.5} aria-hidden />
        </span>
        <h1 className="mt-8 font-display text-5xl font-medium">Nothing to check out</h1>
        <p className="mt-3 max-w-md text-ink-soft">Your cart is empty. Add a few favourites and come back to complete your order.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Browse the shop</Link>
      </div>
    );
  }

  const PayOption = ({ value, icon: Icon, title, text }: { value: Payment; icon: typeof CreditCard; title: string; text: string }) => (
    <label className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${payment === value ? "border-emerald-800 bg-emerald-50/60 ring-1 ring-emerald-800" : "border-line hover:border-emerald-700/50"}`}>
      <input type="radio" name="payment" value={value} checked={payment === value} onChange={() => setPayment(value)} className="h-4 w-4 accent-emerald-800" />
      <Icon className="h-5 w-5 text-emerald-800" aria-hidden />
      <span>
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="block text-xs text-muted">{text}</span>
      </span>
    </label>
  );

  return (
    <div className="container-x py-10 lg:py-14">
      <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-emerald-800">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to cart
      </Link>
      <h1 className="mt-4 font-display text-5xl font-medium">Checkout</h1>

      <div role="note" className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-light/40 p-4 text-sm text-ink-soft">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
        <p>
          <strong className="text-ink">Demo checkout.</strong> This store is a portfolio project. No payment gateway is connected, no card is charged and no data leaves your browser. Please don&apos;t enter real card details. Use 4242 4242 4242 4242 with any future date.
        </p>
      </div>

      <form onSubmit={placeOrder} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
        <div className="space-y-10">
          <section aria-labelledby="contact-h">
            <h2 id="contact-h" className="flex items-center gap-3 font-display text-2xl font-medium">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-900 font-sans text-sm font-bold text-white">1</span> Contact information
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} error={errors.email} />
              <Field id="phone" label="Phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={set("phone")} error={errors.phone} />
            </div>
          </section>

          <section aria-labelledby="ship-h">
            <h2 id="ship-h" className="flex items-center gap-3 font-display text-2xl font-medium">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-900 font-sans text-sm font-bold text-white">2</span> Shipping address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field id="firstName" label="First name" autoComplete="given-name" value={form.firstName} onChange={set("firstName")} error={errors.firstName} />
              <Field id="lastName" label="Last name" autoComplete="family-name" value={form.lastName} onChange={set("lastName")} error={errors.lastName} />
              <Field id="address" label="Street address" autoComplete="address-line1" className="sm:col-span-2" value={form.address} onChange={set("address")} error={errors.address} />
              <Field id="apartment" label="Apartment, suite (optional)" autoComplete="address-line2" className="sm:col-span-2" value={form.apartment} onChange={set("apartment")} />
              <Field id="city" label="City" autoComplete="address-level2" value={form.city} onChange={set("city")} error={errors.city} />
              <Field id="state" label="State / Province" autoComplete="address-level1" value={form.state} onChange={set("state")} />
              <Field id="zip" label="ZIP / Postal code" autoComplete="postal-code" value={form.zip} onChange={set("zip")} error={errors.zip} />
              <div>
                <label htmlFor="country" className="text-xs font-semibold text-ink-soft">Country</label>
                <select id="country" value={form.country} onChange={set("country")} className="input mt-1.5" autoComplete="country-name">
                  {countries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="text-xs font-semibold text-ink-soft">Delivery method</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {[
                  { v: "standard" as const, t: "Standard", d: "2–4 business days", p: standardCost },
                  { v: "express" as const, t: "Express", d: "Next business day", p: 19 },
                ].map((o) => (
                  <label key={o.v} className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 transition ${ship === o.v ? "border-emerald-800 bg-emerald-50/60 ring-1 ring-emerald-800" : "border-line hover:border-emerald-700/50"}`}>
                    <span className="flex items-center gap-3">
                      <input type="radio" name="ship" checked={ship === o.v} onChange={() => setShip(o.v)} className="h-4 w-4 accent-emerald-800" />
                      <span>
                        <span className="block text-sm font-semibold text-ink">{o.t}</span>
                        <span className="block text-xs text-muted">{o.d}</span>
                      </span>
                    </span>
                    <span className="text-sm font-semibold">{o.p === 0 ? "Free" : formatPrice(o.p)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section aria-labelledby="pay-h">
            <h2 id="pay-h" className="flex items-center gap-3 font-display text-2xl font-medium">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-900 font-sans text-sm font-bold text-white">3</span> Payment method
            </h2>
            <div className="mt-5 grid gap-3" role="radiogroup" aria-label="Payment method">
              <PayOption value="card" icon={CreditCard} title="Credit / debit card" text="Visa, Mastercard, Amex (demo)" />
              <PayOption value="paypal" icon={Wallet} title="PayPal" text="You'd be redirected to PayPal (demo)" />
              <PayOption value="cod" icon={Banknote} title="Cash on delivery" text="Pay when your order arrives" />
            </div>
            {payment === "card" && (
              <div className="mt-5 grid animate-fade-in gap-4 rounded-2xl border border-line bg-cream/50 p-5 sm:grid-cols-2">
                <Field id="cardName" label="Name on card" autoComplete="off" className="sm:col-span-2" value={form.cardName} onChange={set("cardName")} error={errors.cardName} />
                <Field id="cardNumber" label="Card number (demo)" inputMode="numeric" autoComplete="off" placeholder="4242 4242 4242 4242" className="sm:col-span-2" value={form.cardNumber} onChange={set("cardNumber")} error={errors.cardNumber} />
                <Field id="expiry" label="Expiry (MM/YY)" inputMode="numeric" autoComplete="off" placeholder="12/28" value={form.expiry} onChange={set("expiry")} error={errors.expiry} />
                <Field id="cvc" label="CVC" inputMode="numeric" autoComplete="off" placeholder="123" value={form.cvc} onChange={set("cvc")} error={errors.cvc} />
              </div>
            )}
            {payment === "paypal" && <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-ink-soft">In a live store you would continue to PayPal to approve the payment. In this demo, your order is confirmed instantly.</p>}
            {payment === "cod" && <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-ink-soft">Pay in cash or by card when your order is delivered.</p>}
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-cream/60 p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl font-medium">Order summary</h2>
          <ul className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1">
            {cart.map((l) => {
              const color = l.product.colors.find((c) => c.name === l.color) ?? l.product.colors[0];
              return (
                <li key={l.key} className="flex items-center gap-4">
                  <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl">
                    <ProductArt kind={l.product.kind} variant={l.product.variant} color={color} backdrop={l.product.backdrop} label={l.product.name} className="h-full w-full" />
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block truncate font-semibold text-ink">{l.product.name}</span>
                    <span className="block text-xs text-muted">
                      {[l.color, l.size].filter(Boolean).join(" · ")} · Qty {l.qty}
                    </span>
                  </span>
                  <span className="text-sm font-semibold">{formatPrice(l.lineTotal)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 border-t border-line pt-6">
            <PromoCode />
          </div>
          <div className="mt-2">
            <OrderTotals shippingOverride={shipCost} />
          </div>
          <button type="submit" disabled={submitting} className="btn btn-primary mt-6 h-13 w-full text-base">
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Processing demo order…
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden /> Place order · {formatPrice(total - shipping + shipCost)}
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-muted">Demo only. You will not be charged.</p>
        </aside>
      </form>
    </div>
  );
}
