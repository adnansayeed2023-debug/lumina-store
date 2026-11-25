import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import Newsletter from "./Newsletter";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/shop?sort=newest", label: "New arrivals" },
      { href: "/shop?sort=popular", label: "Best sellers" },
      { href: "/collections", label: "Collections" },
      { href: "/shop?category=watches", label: "Watches" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/help#faq", label: "FAQ" },
      { href: "/help#shipping", label: "Shipping" },
      { href: "/help#returns", label: "Returns & exchanges" },
      { href: "/help#contact", label: "Contact us" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/wishlist", label: "Wishlist" },
      { href: "/cart", label: "Cart" },
      { href: "/checkout", label: "Checkout" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-emerald-50">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr] lg:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-100/70">
            Thoughtfully designed essentials for modern living. Crafted from responsible materials and made to last for years, not seasons.
          </p>
          <div className="mt-8 max-w-sm">
            <p className="mb-3 text-sm font-semibold text-white">Join the Lumina Circle</p>
            <Newsletter compact />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-emerald-100/75 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold">Visit</p>
            <ul className="mt-5 space-y-3 text-sm text-emerald-100/75">
              <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />18 Atelier Lane, Design District</li>
              <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />+1 (555) 014-2290</li>
              <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />hello@lumina.example</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-emerald-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumina Store. A portfolio demo, no real orders are processed.</p>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
            {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"].map((m) => (
              <li key={m} className="rounded-md border border-white/15 px-2.5 py-1 font-semibold tracking-wide text-emerald-50/80">{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
