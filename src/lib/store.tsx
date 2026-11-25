"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Heart, Info, X } from "lucide-react";
import { getProductById, FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT, TAX_RATE, type Product } from "./products";

export interface CartItem {
  key: string;
  productId: string;
  color: string;
  size?: string;
  qty: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotal: number;
}

type ToastKind = "success" | "info" | "wishlist";
interface Toast {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
}

interface StoreValue {
  ready: boolean;
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  discount: number;
  promo: { code: string; percent: number } | null;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  shipping: number;
  tax: number;
  total: number;
  addToCart: (product: Product, opts?: { color?: string; size?: string; qty?: number }) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  wishlist: string[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (product: Product) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toast: (t: Omit<Toast, "id">) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export const PROMO_CODES: Record<string, number> = { WINTER15: 15, LUMINA10: 10 };

const CART_KEY = "lumina-cart-v1";
const WISHLIST_KEY = "lumina-wishlist-v1";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode) – keep in memory only */
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [promo, setPromo] = useState<{ code: string; percent: number } | null>(null);
  const toastId = useRef(0);
  const itemsRef = useRef<CartItem[]>([]);
  const wishlistRef = useRef<string[]>([]);
  itemsRef.current = items;
  wishlistRef.current = wishlist;

  useEffect(() => {
    const storedCart = readStorage<CartItem[]>(CART_KEY, []);
    const storedWish = readStorage<string[]>(WISHLIST_KEY, []);
    setItems(Array.isArray(storedCart) ? storedCart.filter((i) => getProductById(i.productId) && i.qty > 0) : []);
    setWishlist(Array.isArray(storedWish) ? storedWish.filter((id) => getProductById(id)) : []);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeStorage(CART_KEY, items);
  }, [items, ready]);

  useEffect(() => {
    if (ready) writeStorage(WISHLIST_KEY, wishlist);
  }, [wishlist, ready]);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = ++toastId.current;
      setToasts((prev) => [...prev.slice(-2), { ...t, id }]);
      window.setTimeout(() => dismiss(id), 3200);
    },
    [dismiss],
  );

  const addToCart = useCallback<StoreValue["addToCart"]>(
    (product, opts = {}) => {
      const color = opts.color ?? product.colors[0].name;
      const size = opts.size ?? (product.sizes ? product.sizes[0] : undefined);
      const qty = Math.max(1, opts.qty ?? 1);
      const key = `${product.id}__${color}__${size ?? ""}`;
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + qty) } : i));
        return [...prev, { key, productId: product.id, color, size, qty }];
      });
      toast({ kind: "success", title: "Added to cart", description: `${qty} × ${product.name}${size ? ` · ${size}` : ""}` });
    },
    [toast],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i)));
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      const item = itemsRef.current.find((i) => i.key === key);
      const product = item && getProductById(item.productId);
      if (product) toast({ kind: "info", title: "Removed from cart", description: product.name });
      setItems((prev) => prev.filter((i) => i.key !== key));
    },
    [toast],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setPromo(null);
  }, []);

  const applyPromo = useCallback(
    (raw: string) => {
      const code = raw.trim().toUpperCase();
      const percent = PROMO_CODES[code];
      if (!percent) return false;
      setPromo({ code, percent });
      toast({ kind: "success", title: "Promo code applied", description: `${code}: ${percent}% off your order` });
      return true;
    },
    [toast],
  );

  const removePromo = useCallback(() => setPromo(null), []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      const has = wishlistRef.current.includes(product.id);
      toast(
        has
          ? { kind: "info", title: "Removed from wishlist", description: product.name }
          : { kind: "wishlist", title: "Saved to wishlist", description: product.name },
      );
      setWishlist((prev) => (has ? prev.filter((id) => id !== product.id) : prev.includes(product.id) ? prev : [...prev, product.id]));
    },
    [toast],
  );

  const value = useMemo<StoreValue>(() => {
    const cart: CartLine[] = items
      .map((i) => {
        const product = getProductById(i.productId);
        return product ? { ...i, product, lineTotal: product.price * i.qty } : null;
      })
      .filter((x): x is CartLine => x !== null);
    const subtotal = cart.reduce((s, l) => s + l.lineTotal, 0);
    const discount = promo ? Math.round(subtotal * promo.percent) / 100 : 0;
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
    const tax = Math.round((subtotal - discount) * TAX_RATE * 100) / 100;
    return {
      ready,
      cart,
      cartCount: cart.reduce((s, l) => s + l.qty, 0),
      subtotal,
      discount,
      promo,
      applyPromo,
      removePromo,
      shipping,
      tax,
      total: subtotal - discount + shipping + tax,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      wishlist,
      isWishlisted: (id: string) => wishlist.includes(id),
      toggleWishlist,
      cartOpen,
      setCartOpen,
      toast,
    };
  }, [items, wishlist, ready, cartOpen, promo, applyPromo, removePromo, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, toast]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_50px_-20px_rgba(6,46,34,0.35)] backdrop-blur"
          >
            <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${t.kind === "info" ? "bg-mist text-ink-soft" : "bg-emerald-50 text-emerald-800"}`}>
              {t.kind === "success" && <CheckCircle2 className="h-4 w-4" aria-hidden />}
              {t.kind === "wishlist" && <Heart className="h-4 w-4 fill-current" aria-hidden />}
              {t.kind === "info" && <Info className="h-4 w-4" aria-hidden />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{t.title}</p>
              {t.description && <p className="truncate text-sm text-muted">{t.description}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} className="rounded-full p-1 text-muted transition hover:bg-mist hover:text-ink" aria-label="Dismiss notification">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
