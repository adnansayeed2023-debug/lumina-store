import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Lumina Store home" className="group inline-flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[20deg]" aria-hidden>
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1dca8" />
            <stop offset="1" stopColor="#a8843d" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill={light ? "#ffffff" : "#064e3b"} />
        <path d="M20 7 L23 17 L33 20 L23 23 L20 33 L17 23 L7 20 L17 17 Z" fill="url(#logo-g)" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-semibold tracking-[0.18em] ${light ? "text-white" : "text-ink"}`}>LUMINA</span>
        <span className={`mt-0.5 block text-[0.55rem] font-semibold tracking-[0.5em] ${light ? "text-gold-light" : "text-gold-dark"}`}>STORE</span>
      </span>
    </Link>
  );
}
