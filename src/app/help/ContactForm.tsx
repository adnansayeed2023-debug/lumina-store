"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { useStore } from "@/lib/store";

export default function ContactForm() {
  const { toast } = useStore();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      noValidate
      className="grid gap-4 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(6,46,34,0.4)] sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        if (!data.get("name") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email"))) || !data.get("message")) {
          setError("Please fill in your name, a valid email and a message.");
          return;
        }
        setError("");
        setSending(true);
        window.setTimeout(() => {
          setSending(false);
          form.reset();
          toast({ kind: "success", title: "Message sent (demo)", description: "We'd normally reply within one business day." });
        }, 1000);
      }}
    >
      <div>
        <label htmlFor="c-name" className="text-xs font-semibold text-ink-soft">Name</label>
        <input id="c-name" name="name" className="input mt-1.5" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="c-email" className="text-xs font-semibold text-ink-soft">Email</label>
        <input id="c-email" name="email" type="email" className="input mt-1.5" autoComplete="email" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-msg" className="text-xs font-semibold text-ink-soft">Message</label>
        <textarea id="c-msg" name="message" rows={5} className="input mt-1.5 resize-none" />
      </div>
      {error && <p className="text-sm text-[#b4412f] sm:col-span-2" role="alert">{error}</p>}
      <button type="submit" disabled={sending} className="btn btn-primary sm:col-span-2 sm:w-fit">
        {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
