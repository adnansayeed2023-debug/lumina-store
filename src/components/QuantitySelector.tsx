"use client";

import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({
  value,
  onChange,
  size = "md",
  label = "Quantity",
}: {
  value: number;
  onChange: (n: number) => void;
  size?: "sm" | "md";
  label?: string;
}) {
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-8" : "w-11";
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-line bg-white`} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} className={`grid ${h} ${w} place-items-center rounded-full text-ink-soft transition hover:text-emerald-800 disabled:opacity-35`} aria-label="Decrease quantity">
        <Minus className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span className={`min-w-7 text-center text-sm font-semibold tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button type="button" onClick={() => onChange(Math.min(99, value + 1))} disabled={value >= 99} className={`grid ${h} ${w} place-items-center rounded-full text-ink-soft transition hover:text-emerald-800 disabled:opacity-35`} aria-label="Increase quantity">
        <Plus className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
