import { DrawProduct } from "./ProductArt";
import type { ArtKind, ProductColor } from "@/lib/products";

interface Placed {
  kind: ArtKind;
  variant?: number;
  color: ProductColor;
  x: number;
  y: number;
  s: number;
  bottom?: number;
  uid: string;
}

function Place({ kind, variant, color, x, y, s, bottom = 396, uid }: Placed) {
  return (
    <g transform={`translate(${x - 200 * s} ${y - bottom * s}) scale(${s})`}>
      <DrawProduct kind={kind} variant={variant} color={color} uid={uid} />
    </g>
  );
}

function Pedestal({ cx, top, rx, id }: { cx: number; top: number; rx: number; id: string }) {
  return (
    <g>
      <path d={`M${cx - rx} ${top} V640 H${cx + rx} V${top}`} fill={`url(#${id})`} />
      <ellipse cx={cx} cy={top} rx={rx} ry={rx * 0.16} fill="#fdfbf6" />
      <ellipse cx={cx} cy={top} rx={rx} ry={rx * 0.16} fill="none" stroke="#e4dccb" />
    </g>
  );
}

/** Original composed hero scene, fully vector, no external images. */
export default function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 640" className={className} role="img" aria-label="Lumina leather tote, eau de parfum and chronograph watch displayed on cream pedestals">
      <defs>
        <linearGradient id="hero-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b5d46" />
          <stop offset="1" stopColor="#052e22" />
        </linearGradient>
        <linearGradient id="hero-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7c1" />
          <stop offset="1" stopColor="#b8924a" />
        </linearGradient>
        <linearGradient id="hero-ped" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fbf8f1" />
          <stop offset="1" stopColor="#ddd3bf" />
        </linearGradient>
        <radialGradient id="hero-shadow">
          <stop offset="0" stopColor="#052e22" stopOpacity="0.3" />
          <stop offset="1" stopColor="#052e22" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="640" fill="#f4efe6" />
      <path d="M80 640 V270 C80 105 520 105 520 270 V640 Z" fill="url(#hero-arch)" />
      <circle cx="300" cy="268" r="118" fill="url(#hero-sun)" opacity="0.95" />
      <circle cx="300" cy="268" r="140" fill="none" stroke="#c9a45c" strokeOpacity="0.45" />
      <circle cx="300" cy="268" r="164" fill="none" stroke="#c9a45c" strokeOpacity="0.2" />

      {/* botanical sprigs */}
      <g fill="#2f6b52">
        <path d="M40 640 C60 540, 70 470, 120 400" stroke="#2f6b52" strokeWidth="3" fill="none" />
        {[
          [70, 560, -38], [86, 510, 32], [98, 470, -30], [112, 430, 36], [60, 600, 40],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="11" ry="28" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
      <g fill="#c9a45c" opacity="0.85">
        <path d="M560 640 C548 560, 540 520, 500 470" stroke="#b8924a" strokeWidth="2.5" fill="none" />
        {[
          [540, 560, 30], [528, 520, -28], [514, 492, 26],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="7" ry="18" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>

      <Pedestal cx={300} top={470} rx={136} id="hero-ped" />
      <Pedestal cx={150} top={548} rx={84} id="hero-ped" />
      <Pedestal cx={458} top={528} rx={88} id="hero-ped" />

      <ellipse cx="300" cy="472" rx="105" ry="12" fill="url(#hero-shadow)" />
      <ellipse cx="150" cy="550" rx="55" ry="8" fill="url(#hero-shadow)" />
      <ellipse cx="458" cy="530" rx="60" ry="9" fill="url(#hero-shadow)" />

      <Place uid="hero-tote" kind="tote" color={{ name: "Cognac", hex: "#a0623a" }} x={300} y={474} s={0.98} />
      <Place uid="hero-perfume" kind="perfume" color={{ name: "Amber", hex: "#d9a95b" }} x={150} y={552} s={0.62} bottom={390} />
      <Place uid="hero-watch" kind="watch" color={{ name: "Gold", hex: "#c9a45c", accent: "#064e3b" }} x={458} y={532} s={0.54} bottom={430} />
    </svg>
  );
}
