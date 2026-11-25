"use client";

import { useState } from "react";
import { Tag, X } from "lucide-react";
import { useStore } from "@/lib/store";

export default function PromoCode() {
  const { promo, applyPromo, removePromo } = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (promo) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm">
        <span className="flex items-center gap-2 font-semibold text-emerald-900">
          <Tag className="h-4 w-4" aria-hidden /> {promo.code} · {promo.percent}% off
        </span>
        <button type="button" onClick={removePromo} className="rounded-full p-1 text-emerald-900 hover:bg-white" aria-label="Remove promo code">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!code.trim()) return setError("Enter a promo code.");
        if (!applyPromo(code)) setError("That code isn't valid. Try WINTER15.");
        else {
          setError("");
          setCode("");
        }
      }}
    >
      <label htmlFor="promo" className="text-xs font-semibold text-ink-soft">Promo code</label>
      <div className="mt-1.5 flex gap-2">
        <input id="promo" value={code} onChange={(e) => { setCode(e.target.value); setError(""); }} placeholder="e.g. WINTER15" aria-invalid={Boolean(error)} aria-describedby="promo-msg" className="input py-2.5 uppercase placeholder:normal-case" />
        <button type="submit" className="btn btn-outline px-5 py-2.5">Apply</button>
      </div>
      <p id="promo-msg" className="mt-1.5 min-h-4 text-xs text-[#b4412f]">{error}</p>
    </form>
  );
}
