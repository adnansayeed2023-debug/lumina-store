import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import ProductArt from "@/components/ProductArt";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="order-2 lg:order-1">
          <span className="eyebrow">Error 404</span>
          <h1 className="mt-4 font-display text-6xl font-medium leading-[0.95] sm:text-8xl">
            Lost in <em className="text-emerald-800">the aisles.</em>
          </h1>
          <p className="mt-6 max-w-md text-ink-soft">The page you&apos;re looking for has moved, sold out, or never existed. Let&apos;s get you back to something beautiful.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back to home <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/shop" className="btn btn-outline">
              <Search className="h-4 w-4" aria-hidden /> Browse the shop
            </Link>
          </div>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
          <p aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[10rem] font-semibold leading-none text-emerald-900/10 sm:text-[14rem]">
            404
          </p>
          <div className="relative animate-float overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(6,46,34,0.5)]">
            <ProductArt kind="sunglasses" color={{ name: "Gold", hex: "#c9a45c", accent: "#2b4a3c" }} view={3} variant={1} label="Gold aviator sunglasses" className="aspect-[4/5] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
