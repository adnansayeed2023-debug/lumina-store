import type { ArtKind, ProductColor } from "@/lib/products";

/**
 * Original, hand-built SVG product renders.
 * Every product image on the site is drawn in code, so there are no external
 * image requests, no licensing concerns and no broken images. Colour swatches
 * re-colour the product live. To use real photography instead, swap this
 * component for next/image in ProductCard and ProductGallery.
 */

function clamp(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function shade(hex: string, amount: number) {
  const h = hex.replace("#", "");
  const num = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  let r = (num >> 16) & 255;
  let g = (num >> 8) & 255;
  let b = num & 255;
  if (amount >= 0) {
    r += (255 - r) * amount;
    g += (255 - g) * amount;
    b += (255 - b) * amount;
  } else {
    r *= 1 + amount;
    g *= 1 + amount;
    b *= 1 + amount;
  }
  return `#${((1 << 24) + (clamp(r) << 16) + (clamp(g) << 8) + clamp(b)).toString(16).slice(1)}`;
}

function hash(input: string) {
  let h = 5381;
  for (let i = 0; i < input.length; i++) h = (h * 33) ^ input.charCodeAt(i);
  return (h >>> 0).toString(36);
}

const GOLD = "#c9a45c";
const GOLD_LIGHT = "#f1dca8";
const GOLD_DARK = "#9c7a35";

interface DrawProps {
  kind: ArtKind;
  variant?: number;
  color: ProductColor;
  uid: string;
}

/** Linear gradient helper: light on the left/top, darker on the right/bottom. */
function Lin({ id, from, to, x2 = 1, y2 = 0 }: { id: string; from: string; to: string; x2?: number; y2?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

function GoldGrad({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={GOLD_LIGHT} />
      <stop offset="0.45" stopColor={GOLD} />
      <stop offset="1" stopColor={GOLD_DARK} />
    </linearGradient>
  );
}

export function DrawProduct({ kind, variant = 0, color, uid }: DrawProps) {
  const c = color.hex;
  const a = color.accent ?? GOLD;
  const g = (name: string) => `${uid}-${name}`;
  const u = (name: string) => `url(#${g(name)})`;

  switch (kind) {
    case "watch": {
      const metal = c;
      const dial = a;
      const isChrono = variant === 0;
      const strap = isChrono ? "#4a2f1f" : metal;
      return (
        <g>
          <defs>
            <Lin id={g("metal")} from={shade(metal, 0.45)} to={shade(metal, -0.35)} x2={1} y2={1} />
            <radialGradient id={g("dial")} cx="0.4" cy="0.35" r="0.75">
              <stop offset="0" stopColor={shade(dial, 0.25)} />
              <stop offset="1" stopColor={shade(dial, -0.35)} />
            </radialGradient>
            <Lin id={g("strap")} from={shade(strap, 0.15)} to={shade(strap, -0.3)} />
            {!isChrono && (
              <pattern id={g("mesh")} width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill={shade(metal, -0.05)} />
                <path d="M0 4 L4 0" stroke={shade(metal, -0.3)} strokeWidth="0.8" />
              </pattern>
            )}
          </defs>
          <rect x="166" y="70" width="68" height="360" rx="22" fill={isChrono ? u("strap") : u("mesh")} />
          {isChrono && (
            <>
              <path d="M172 90 V160 M228 90 V160 M172 340 V410 M228 340 V410" stroke={shade(strap, 0.3)} strokeWidth="1.2" strokeDasharray="4 4" />
              <rect x="174" y="372" width="52" height="12" rx="4" fill="none" stroke={u("metal")} strokeWidth="4" />
            </>
          )}
          <rect x="285" y="238" width="18" height="24" rx="4" fill={u("metal")} />
          {isChrono && (
            <>
              <rect x="276" y="196" width="12" height="16" rx="3" fill={u("metal")} transform="rotate(-30 282 204)" />
              <rect x="276" y="288" width="12" height="16" rx="3" fill={u("metal")} transform="rotate(30 282 296)" />
            </>
          )}
          <circle cx="200" cy="250" r={isChrono ? 92 : 86} fill={u("metal")} />
          <circle cx="200" cy="250" r={isChrono ? 80 : 78} fill={shade(metal, -0.4)} />
          <circle cx="200" cy="250" r={isChrono ? 76 : 75} fill={u("dial")} />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x="198"
              y={isChrono ? 180 : 181}
              width={i % 3 === 0 ? 4 : 2.5}
              height={i % 3 === 0 ? 14 : 8}
              rx="1"
              fill={isChrono ? GOLD_LIGHT : shade(metal, -0.2)}
              transform={`rotate(${i * 30} 200 250)`}
            />
          ))}
          {isChrono && (
            <>
              {[
                [200, 222],
                [176, 262],
                [224, 262],
              ].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="13" fill={shade(dial, -0.25)} stroke={GOLD} strokeWidth="1.2" />
                  <line x1={x} y1={y} x2={x} y2={y - 9} stroke={GOLD_LIGHT} strokeWidth="1.4" />
                </g>
              ))}
              <text x="200" y="298" textAnchor="middle" fontSize="7" letterSpacing="2" fill={GOLD_LIGHT} fontFamily="Georgia, serif">
                LUMINA
              </text>
            </>
          )}
          <line x1="200" y1="250" x2="200" y2={isChrono ? 192 : 186} stroke={isChrono ? GOLD_LIGHT : shade(metal, -0.35)} strokeWidth="3" strokeLinecap="round" transform="rotate(52 200 250)" />
          <line x1="200" y1="250" x2="200" y2="210" stroke={isChrono ? GOLD_LIGHT : shade(metal, -0.35)} strokeWidth="4" strokeLinecap="round" transform="rotate(-62 200 250)" />
          <line x1="200" y1="262" x2="200" y2="186" stroke={isChrono ? "#e8c27a" : "#b0413e"} strokeWidth="1.2" transform="rotate(160 200 250)" />
          <circle cx="200" cy="250" r="4.5" fill={isChrono ? GOLD_LIGHT : shade(metal, -0.35)} />
          <path d="M140 200 A 76 76 0 0 1 230 178" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="10" fill="none" strokeLinecap="round" />
        </g>
      );
    }

    case "headphones": {
      return (
        <g>
          <defs>
            <Lin id={g("body")} from={shade(c, 0.25)} to={shade(c, -0.25)} x2={1} y2={1} />
            <Lin id={g("cush")} from={shade(c, -0.15)} to={shade(c, -0.45)} />
            <GoldGrad id={g("gold")} />
          </defs>
          <path d="M112 270 C108 130, 292 130, 288 270" fill="none" stroke={u("body")} strokeWidth="22" strokeLinecap="round" />
          <path d="M132 232 C140 150, 260 150, 268 232" fill="none" stroke={shade(c, -0.3)} strokeWidth="10" strokeLinecap="round" opacity="0.55" />
          <rect x="102" y="232" width="20" height="44" rx="6" fill={u("gold")} />
          <rect x="278" y="232" width="20" height="44" rx="6" fill={u("gold")} />
          {[
            [78, 1],
            [262, -1],
          ].map(([x, dir], i) => (
            <g key={i}>
              <rect x={x} y="252" width="60" height="118" rx="30" fill={u("body")} />
              <rect x={x + (dir === 1 ? 34 : 6)} y="262" width="20" height="98" rx="10" fill={u("cush")} />
              <ellipse cx={x + 30} cy="311" rx="18" ry="40" fill="none" stroke={u("gold")} strokeWidth="2.5" opacity="0.9" />
            </g>
          ))}
          <path d="M150 168 C175 150, 225 150, 250 168" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      );
    }

    case "earbuds": {
      return (
        <g>
          <defs>
            <Lin id={g("case")} from={shade(c, 0.35)} to={shade(c, -0.2)} x2={1} y2={1} />
            <Lin id={g("bud")} from={shade(c, 0.4)} to={shade(c, -0.25)} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <rect x="118" y="230" width="164" height="128" rx="58" fill={u("case")} />
          <path d="M122 280 H278" stroke={shade(c, -0.3)} strokeWidth="2" />
          <rect x="184" y="274" width="32" height="10" rx="5" fill={u("gold")} />
          <circle cx="200" cy="320" r="3" fill={c === "#0b5d46" ? GOLD_LIGHT : "#2f8f6b"} />
          <path d="M140 246 C170 238, 230 238, 262 246" stroke="#fff" strokeOpacity="0.4" strokeWidth="5" fill="none" strokeLinecap="round" />
          {[
            [150, 178, -18],
            [252, 172, 22],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <rect x={x - 9} y={y} width="18" height="56" rx="9" fill={u("bud")} />
              <ellipse cx={x} cy={y} rx="26" ry="24" fill={u("bud")} />
              <ellipse cx={x + 4} cy={y - 2} rx="11" ry="10" fill={shade(c, -0.35)} />
              <rect x={x - 9} y={y + 50} width="18" height="6" rx="3" fill={u("gold")} />
            </g>
          ))}
        </g>
      );
    }

    case "speaker": {
      return (
        <g>
          <defs>
            <pattern id={g("fab")} width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill={c} />
              <circle cx="3" cy="3" r="1.2" fill={shade(c, -0.25)} />
            </pattern>
            <Lin id={g("shine")} from="#ffffff" to="#000000" />
            <GoldGrad id={g("gold")} />
          </defs>
          <rect x="138" y="140" width="124" height="236" rx="34" fill={u("fab")} />
          <rect x="138" y="140" width="124" height="236" rx="34" fill={u("shine")} opacity="0.18" style={{ mixBlendMode: "overlay" }} />
          <rect x="138" y="140" width="124" height="236" rx="34" fill="none" stroke={shade(c, -0.3)} strokeWidth="1.5" opacity="0.5" />
          <ellipse cx="200" cy="146" rx="58" ry="16" fill={shade(c, -0.15)} />
          <ellipse cx="200" cy="144" rx="40" ry="10" fill={u("gold")} />
          <ellipse cx="200" cy="142" rx="14" ry="3.5" fill={GOLD_LIGHT} />
          <rect x="190" y="340" width="20" height="4" rx="2" fill={u("gold")} />
          <path d="M150 170 V340" stroke="#fff" strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    }

    case "tote": {
      return (
        <g>
          <defs>
            <Lin id={g("body")} from={shade(c, 0.18)} to={shade(c, -0.28)} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <path d="M150 210 C150 120, 250 120, 250 210" fill="none" stroke={shade(c, -0.2)} strokeWidth="12" strokeLinecap="round" />
          <path d="M168 210 C168 140, 232 140, 232 210" fill="none" stroke={shade(c, -0.35)} strokeWidth="10" strokeLinecap="round" />
          <path d="M112 205 H288 L306 382 C307 390, 300 396, 292 396 H108 C100 396, 93 390, 94 382 Z" fill={u("body")} />
          <path d="M112 205 H288 L290 226 H110 Z" fill={shade(c, -0.15)} />
          <path d="M116 234 H284" stroke={shade(c, 0.35)} strokeWidth="1.3" strokeDasharray="5 4" />
          {[150, 250].map((x) => (
            <g key={x}>
              <rect x={x - 9} y="198" width="18" height="16" rx="4" fill={u("gold")} />
            </g>
          ))}
          <rect x="182" y="290" width="36" height="14" rx="3" fill={u("gold")} />
          <path d="M122 250 L110 380" stroke="#fff" strokeOpacity="0.18" strokeWidth="10" strokeLinecap="round" />
        </g>
      );
    }

    case "backpack": {
      return (
        <g>
          <defs>
            <Lin id={g("body")} from={shade(c, 0.2)} to={shade(c, -0.3)} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <path d="M178 140 C178 108, 222 108, 222 140" fill="none" stroke={shade(c, -0.3)} strokeWidth="10" strokeLinecap="round" />
          <rect x="126" y="134" width="148" height="262" rx="56" fill={u("body")} />
          <path d="M140 196 C160 170, 240 170, 260 196" fill="none" stroke={shade(c, -0.35)} strokeWidth="3" />
          <circle cx="258" cy="200" r="5" fill={u("gold")} />
          <rect x="254" y="200" width="8" height="18" rx="3" fill={u("gold")} />
          <rect x="146" y="262" width="108" height="112" rx="26" fill={shade(c, -0.12)} stroke={shade(c, -0.35)} strokeWidth="2" />
          <path d="M152 284 H248" stroke={shade(c, -0.4)} strokeWidth="2" />
          <rect x="236" y="282" width="8" height="16" rx="3" fill={u("gold")} />
          <rect x="184" y="318" width="32" height="10" rx="2" fill={shade(c, 0.3)} opacity="0.8" />
          <path d="M126 220 C112 240, 112 330, 126 360 M274 220 C288 240, 288 330, 274 360" stroke={shade(c, -0.35)} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M142 170 V320" stroke="#fff" strokeOpacity="0.18" strokeWidth="10" strokeLinecap="round" />
        </g>
      );
    }

    case "wallet": {
      return (
        <g transform="rotate(-8 200 260)">
          <defs>
            <Lin id={g("body")} from={shade(c, 0.2)} to={shade(c, -0.3)} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <rect x="150" y="168" width="104" height="64" rx="6" fill="#f3ead7" transform="rotate(10 202 200)" />
          <rect x="138" y="178" width="110" height="64" rx="6" fill={u("gold")} transform="rotate(-4 193 210)" />
          <rect x="112" y="200" width="176" height="130" rx="16" fill={u("body")} />
          <rect x="122" y="210" width="156" height="110" rx="10" fill="none" stroke={shade(c, 0.35)} strokeWidth="1.3" strokeDasharray="4 3" />
          <path d="M112 246 H288" stroke={shade(c, -0.3)} strokeWidth="2" />
          <circle cx="200" cy="288" r="13" fill="none" stroke={u("gold")} strokeWidth="2.5" />
          <text x="200" y="292.5" textAnchor="middle" fontSize="12" fill={GOLD} fontFamily="Georgia, serif">L</text>
        </g>
      );
    }

    case "perfume": {
      const round = variant === 1;
      return (
        <g>
          <defs>
            <linearGradient id={g("glass")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={shade(c, 0.35)} stopOpacity="0.95" />
              <stop offset="0.5" stopColor={c} stopOpacity="0.9" />
              <stop offset="1" stopColor={shade(c, -0.35)} stopOpacity="0.95" />
            </linearGradient>
            <Lin id={g("cap")} from={round ? "#1d6b52" : GOLD_LIGHT} to={round ? "#06392b" : GOLD_DARK} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          {round ? (
            <>
              <rect x="172" y="104" width="56" height="80" rx="28" fill={u("cap")} />
              <path d="M186 116 V170" stroke="#fff" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M160 112 L240 112 L248 172 L152 172 Z" fill={u("cap")} />
              <path d="M160 112 L200 112 L196 172 L152 172 Z" fill="#fff" opacity="0.2" />
            </>
          )}
          <rect x="178" y="170" width="44" height="26" rx="3" fill={u("gold")} />
          {round ? (
            <ellipse cx="200" cy="300" rx="82" ry="96" fill={u("glass")} />
          ) : (
            <rect x="126" y="194" width="148" height="196" rx="20" fill={u("glass")} />
          )}
          <rect x="158" y={round ? 282 : 270} width="84" height="46" rx="3" fill="#fbf7ee" opacity="0.95" />
          <text x="200" y={round ? 302 : 290} textAnchor="middle" fontSize="11" letterSpacing="3" fill="#0f2a22" fontFamily="Georgia, serif">
            LUMINA
          </text>
          <text x="200" y={round ? 317 : 305} textAnchor="middle" fontSize="6.5" letterSpacing="1.5" fill={GOLD_DARK} fontFamily="Georgia, serif">
            {round ? "VERDANT" : "NUIT D'OR"}
          </text>
          <path d={round ? "M146 240 C134 280, 136 330, 150 360" : "M144 212 V370"} stroke="#fff" strokeOpacity="0.45" strokeWidth="9" fill="none" strokeLinecap="round" />
        </g>
      );
    }

    case "candle": {
      return (
        <g>
          <defs>
            <linearGradient id={g("glass")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={shade(c, 0.25)} />
              <stop offset="0.55" stopColor={c} />
              <stop offset="1" stopColor={shade(c, -0.4)} />
            </linearGradient>
            <radialGradient id={g("flame")} cx="0.5" cy="0.7" r="0.6">
              <stop offset="0" stopColor="#fff7d6" />
              <stop offset="0.6" stopColor="#f6c457" />
              <stop offset="1" stopColor="#e08a2a" />
            </radialGradient>
            <radialGradient id={g("glow")}>
              <stop offset="0" stopColor="#ffe6a6" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ffe6a6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="170" r="70" fill={u("glow")} />
          <path d="M200 140 C188 158, 190 176, 200 184 C210 176, 212 158, 200 140 Z" fill={u("flame")} />
          <line x1="200" y1="184" x2="200" y2="208" stroke="#2b2b2b" strokeWidth="2" />
          <rect x="132" y="204" width="136" height="180" rx="16" fill={u("glass")} />
          <ellipse cx="200" cy="212" rx="62" ry="10" fill="#f6eedd" />
          <rect x="154" y="262" width="92" height="64" rx="4" fill="#fbf7ee" />
          <text x="200" y="288" textAnchor="middle" fontSize="11" letterSpacing="3" fill="#0f2a22" fontFamily="Georgia, serif">LUMINA</text>
          <line x1="180" y1="296" x2="220" y2="296" stroke={GOLD} strokeWidth="1" />
          <text x="200" y="311" textAnchor="middle" fontSize="6.5" letterSpacing="1.5" fill={GOLD_DARK} fontFamily="Georgia, serif">AMBER &amp; OUD</text>
          <path d="M146 222 V370" stroke="#fff" strokeOpacity="0.3" strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    }

    case "vase": {
      return (
        <g>
          <defs>
            <radialGradient id={g("body")} cx="0.35" cy="0.4" r="0.8">
              <stop offset="0" stopColor={shade(c, 0.3)} />
              <stop offset="1" stopColor={shade(c, -0.3)} />
            </radialGradient>
          </defs>
          <g stroke="#7d6a43" strokeWidth="2.2" fill="none" strokeLinecap="round">
            <path d="M196 160 C190 120, 170 90, 150 64" />
            <path d="M204 160 C208 110, 222 80, 246 56" />
            <path d="M200 160 C200 120, 198 96, 202 70" />
          </g>
          {[
            [150, 64], [160, 80], [170, 96], [246, 56], [234, 70], [224, 88], [202, 70], [200, 90], [200, 110],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5" ry="10" fill={i % 2 ? "#c9a45c" : "#b8a173"} transform={`rotate(${i % 2 ? 35 : -35} ${x} ${y})`} />
          ))}
          <path
            d="M176 150 C176 176, 124 206, 124 276 C124 346, 166 388, 200 388 C234 388, 276 346, 276 276 C276 206, 224 176, 224 150 Z"
            fill={u("body")}
          />
          <ellipse cx="200" cy="151" rx="24" ry="6" fill={shade(c, -0.4)} />
          <path d="M150 240 C140 280, 146 320, 166 352" stroke="#fff" strokeOpacity="0.28" strokeWidth="10" fill="none" strokeLinecap="round" />
        </g>
      );
    }

    case "lamp": {
      return (
        <g>
          <defs>
            <radialGradient id={g("globe")} cx="0.42" cy="0.38" r="0.7">
              <stop offset="0" stopColor="#fffdf6" />
              <stop offset="0.6" stopColor={a} />
              <stop offset="1" stopColor="#e9dcc0" />
            </radialGradient>
            <radialGradient id={g("halo")}>
              <stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
            </radialGradient>
            <Lin id={g("base")} from={shade(c, 0.35)} to={shade(c, -0.35)} />
          </defs>
          <circle cx="200" cy="210" r="140" fill={u("halo")} />
          <rect x="176" y="292" width="48" height="82" rx="6" fill={u("base")} />
          <ellipse cx="200" cy="376" rx="62" ry="12" fill={shade(c, -0.25)} />
          <ellipse cx="200" cy="372" rx="62" ry="12" fill={u("base")} />
          <rect x="186" y="284" width="28" height="14" rx="3" fill={shade(c, -0.15)} />
          <circle cx="200" cy="208" r="86" fill={u("globe")} />
          <ellipse cx="172" cy="176" rx="22" ry="14" fill="#fff" opacity="0.6" transform="rotate(-30 172 176)" />
        </g>
      );
    }

    case "mug": {
      const Mug = ({ x, y, s, k }: { x: number; y: number; s: number; k: string }) => (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M100 30 C142 30, 142 96, 100 96" fill="none" stroke={shade(c, -0.15)} strokeWidth="14" />
          <rect x="0" y="0" width="110" height="130" rx="18" fill={u("body")} />
          <ellipse cx="55" cy="6" rx="52" ry="9" fill="#4a2e1c" />
          <ellipse cx="55" cy="5" rx="52" ry="9" fill="none" stroke={shade(c, -0.1)} strokeWidth="3" />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={`${k}${i}`} cx={(i * 37) % 100 + 6} cy={((i * 53) % 110) + 14} r="1.3" fill={shade(c, -0.45)} opacity="0.6" />
          ))}
          <rect x="0" y="104" width="110" height="26" rx="13" fill={a} opacity="0.9" />
          <path d="M14 20 V96" stroke="#fff" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
        </g>
      );
      return (
        <g>
          <defs>
            <Lin id={g("body")} from={shade(c, 0.25)} to={shade(c, -0.15)} />
          </defs>
          <Mug x={200} y={196} s={1} k="b" />
          <Mug x={100} y={236} s={1.1} k="f" />
        </g>
      );
    }

    case "sunglasses": {
      const aviator = variant === 1;
      return (
        <g>
          <defs>
            <linearGradient id={g("lens")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={shade(a, -0.3)} stopOpacity="0.95" />
              <stop offset="1" stopColor={shade(a, 0.2)} stopOpacity="0.85" />
            </linearGradient>
            <Lin id={g("frame")} from={shade(c, 0.35)} to={shade(c, -0.3)} x2={1} y2={1} />
          </defs>
          <path d="M96 222 L58 206 M304 222 L342 206" stroke={u("frame")} strokeWidth={aviator ? 5 : 10} strokeLinecap="round" />
          {aviator ? (
            <>
              <path d="M110 220 C110 210, 120 206, 140 206 H176 C186 206, 190 212, 188 222 C184 262, 168 296, 140 296 C116 296, 108 260, 110 220 Z" fill={u("lens")} stroke={u("frame")} strokeWidth="5" />
              <path d="M290 220 C290 210, 280 206, 260 206 H224 C214 206, 210 212, 212 222 C216 262, 232 296, 260 296 C284 296, 292 260, 290 220 Z" fill={u("lens")} stroke={u("frame")} strokeWidth="5" />
              <path d="M188 214 C195 208, 205 208, 212 214 M186 226 C195 220, 205 220, 214 226" stroke={u("frame")} strokeWidth="4" fill="none" />
            </>
          ) : (
            <>
              <rect x="98" y="208" width="94" height="80" rx="38" fill={u("lens")} stroke={u("frame")} strokeWidth="12" />
              <rect x="208" y="208" width="94" height="80" rx="38" fill={u("lens")} stroke={u("frame")} strokeWidth="12" />
              <path d="M190 228 C196 220, 204 220, 210 228" stroke={u("frame")} strokeWidth="10" fill="none" />
              <circle cx="104" cy="216" r="2.5" fill={GOLD_LIGHT} />
              <circle cx="296" cy="216" r="2.5" fill={GOLD_LIGHT} />
            </>
          )}
          <path d="M122 226 L150 220 M232 226 L260 220" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
          <path d="M120 250 L170 234 M230 250 L280 234" stroke="#fff" strokeOpacity="0.2" strokeWidth="9" strokeLinecap="round" />
        </g>
      );
    }

    case "sneaker": {
      return (
        <g>
          <defs>
            <Lin id={g("upper")} from={shade(c, 0.3)} to={shade(c, -0.12)} x2={1} y2={1} />
            <Lin id={g("sole")} from="#fbfaf6" to="#e6e1d6" x2={0} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <path d="M72 304 H338 V322 C338 331, 331 336, 320 336 H90 C78 336, 70 328, 72 314 Z" fill={c === "#25282b" ? "#2f3236" : u("sole")} />
          <path d="M74 318 H336" stroke={c === "#25282b" ? "#45494e" : "#d8d1c2"} strokeWidth="1.5" />
          <path
            d="M80 304 C78 278, 98 262, 132 258 L182 240 C202 216, 232 200, 266 192 C284 204, 300 204, 312 190 C324 200, 332 244, 334 304 Z"
            fill={u("upper")}
          />
          <path d="M80 304 C80 284, 96 268, 124 264 C112 278, 108 292, 110 304 Z" fill={shade(c, -0.08)} />
          <path d="M312 190 C324 200, 332 244, 334 304 H316 C316 262, 310 226, 298 202 Z" fill={a} />
          <path d="M120 296 C170 288, 240 262, 296 254" stroke={shade(c, -0.25)} strokeWidth="1.4" fill="none" strokeDasharray="4 3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx={190 + i * 15} cy={238 - i * 9} r="2.6" fill={u("gold")} />
              <line x1={186 + i * 15} y1={232 - i * 9} x2={206 + i * 15} y2={226 - i * 9} stroke={shade(c, -0.3)} strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <rect x="296" y="268" width="16" height="8" rx="2" fill={u("gold")} />
          <path d="M140 262 C180 250, 214 226, 244 210" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
      );
    }

    case "tee": {
      return (
        <g>
          <defs>
            <Lin id={g("cloth")} from={shade(c, 0.12)} to={shade(c, -0.18)} x2={1} y2={1} />
            <GoldGrad id={g("gold")} />
          </defs>
          <path
            d="M146 132 L176 118 C186 140, 214 140, 224 118 L254 132 L316 176 L288 230 L262 214 L262 388 C262 392, 258 396, 254 396 H146 C142 396, 138 392, 138 388 V214 L112 230 L84 176 Z"
            fill={u("cloth")}
          />
          <path d="M176 118 C186 140, 214 140, 224 118 C214 150, 186 150, 176 118 Z" fill={shade(c, -0.25)} />
          <path d="M138 214 L112 230 L84 176 M262 214 L288 230 L316 176" fill="none" stroke={shade(c, -0.22)} strokeWidth="1.5" />
          <path d="M138 214 V250 M262 214 V250" stroke={shade(c, -0.22)} strokeWidth="1.5" />
          <path d="M150 380 H250" stroke={shade(c, -0.2)} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="234" cy="176" r="7" fill="none" stroke={u("gold")} strokeWidth="2" />
          <path d="M170 200 C176 260, 168 330, 176 380" stroke="#fff" strokeOpacity="0.14" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M228 220 C222 280, 236 330, 226 380" stroke="#000" strokeOpacity="0.06" strokeWidth="12" fill="none" strokeLinecap="round" />
        </g>
      );
    }
  }
}

export interface ProductArtProps {
  kind: ArtKind;
  variant?: number;
  color: ProductColor;
  backdrop?: string;
  /** 0 = studio, 1 = close-up, 2 = lifestyle, 3 = editorial */
  view?: number;
  label: string;
  className?: string;
}

export default function ProductArt({ kind, variant = 0, color, backdrop = "#eef3ef", view = 0, label, className }: ProductArtProps) {
  const uid = `pa${hash(`${kind}${variant}${color.hex}${color.accent}${backdrop}${view}`)}`;
  const editorial = view === 3;
  const bg = editorial ? "#0b3d2e" : view === 2 ? shade(backdrop, -0.04) : backdrop;

  let productTransform = "";
  if (view === 1) productTransform = "translate(200 250) scale(1.5) translate(-200 -250)";
  if (view === 2) productTransform = "translate(200 392) scale(0.78) translate(-200 -392)";
  if (view === 3) productTransform = "translate(200 260) scale(0.92) translate(-200 -260)";

  return (
    <svg viewBox="0 0 400 500" role="img" aria-label={label} className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${uid}-bgGlow`} cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity={editorial ? 0.08 : 0.75} />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-shadow`}>
          <stop offset="0" stopColor="#0f1f1a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0f1f1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-ped`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fbf8f1" />
          <stop offset="1" stopColor="#e4ddcd" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1dca8" />
          <stop offset="1" stopColor="#a8843d" />
        </linearGradient>
      </defs>

      <rect width="400" height="500" fill={bg} />
      <rect width="400" height="500" fill={`url(#${uid}-bgGlow)`} />

      {view === 2 && (
        <>
          <path d="M70 500 V200 C70 110, 330 110, 330 200 V500 Z" fill={shade(backdrop, 0.45)} />
          <g fill="#2f6b52" opacity="0.9">
            <path d="M40 500 C60 420, 70 380, 96 330" stroke="#2f6b52" strokeWidth="3" fill="none" />
            {[
              [70, 420, -40],
              [84, 380, 30],
              [92, 350, -30],
              [62, 450, 40],
            ].map(([x, y, r], i) => (
              <ellipse key={i} cx={x} cy={y} rx="9" ry="22" transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </g>
          <ellipse cx="200" cy="392" rx="120" ry="18" fill="#f3eee3" />
          <path d="M80 392 V500 H320 V392" fill={`url(#${uid}-ped)`} />
          <ellipse cx="200" cy="392" rx="120" ry="18" fill="#fbf8f1" />
        </>
      )}

      {editorial && (
        <>
          <circle cx="200" cy="240" r="150" fill={`url(#${uid}-sun)`} opacity="0.9" />
          <circle cx="200" cy="240" r="170" fill="none" stroke="#c9a45c" strokeOpacity="0.4" />
        </>
      )}

      {view !== 1 && <ellipse cx="200" cy={view === 2 ? 394 : 408} rx="120" ry="16" fill={`url(#${uid}-shadow)`} />}

      <g transform={productTransform || undefined}>
        <DrawProduct kind={kind} variant={variant} color={color} uid={uid} />
      </g>
    </svg>
  );
}
