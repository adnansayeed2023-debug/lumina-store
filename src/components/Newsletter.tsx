"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Newsletter({ compact = false }: { compact?: boolean }) {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      setEmail("");
      toast({ kind: "success", title: "You're on the list", description: "Check your inbox for 10% off." });
    }, 900);
  };

  return (
    <form onSubmit={submit} noValidate className={compact ? "" : "mx-auto max-w-md"}>
      <label htmlFor={compact ? "nl-footer" : "nl-main"} className="sr-only">Email address</label>
      <div className={`flex items-center gap-2 rounded-full p-1.5 ${compact ? "bg-white/10 ring-1 ring-white/15" : "bg-white shadow-[0_20px_40px_-25px_rgba(6,46,34,0.5)] ring-1 ring-line"}`}>
        <input
          id={compact ? "nl-footer" : "nl-main"}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "loading") setState("idle");
          }}
          placeholder="Your email address"
          aria-invalid={state === "error"}
          aria-describedby={compact ? "nl-footer-msg" : "nl-main-msg"}
          className={`min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none ${compact ? "text-white placeholder:text-emerald-100/50" : "text-ink placeholder:text-muted"}`}
        />
        <button type="submit" disabled={state === "loading"} className={`btn shrink-0 px-5 py-2.5 ${compact ? "btn-gold" : "btn-primary"}`}>
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : state === "done" ? <Check className="h-4 w-4" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
          <span className="hidden sm:inline">{state === "done" ? "Subscribed" : "Subscribe"}</span>
          <span className="sr-only sm:hidden">Subscribe</span>
        </button>
      </div>
      <p id={compact ? "nl-footer-msg" : "nl-main-msg"} className={`mt-2 min-h-5 px-4 text-xs ${state === "error" ? "text-[#e0715f]" : compact ? "text-emerald-100/60" : "text-muted"}`}>
        {state === "error" ? "Please enter a valid email address." : state === "done" ? "Welcome to Lumina. Your 10% code is on its way." : "No spam. Unsubscribe anytime."}
      </p>
    </form>
  );
}
