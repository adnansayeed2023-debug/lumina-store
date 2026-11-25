import type { Metadata } from "next";
import { Mail, MapPin, Phone, RotateCcw, Truck } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Help & Support",
  description: "Shipping, returns, FAQs and contact details for Lumina Store.",
};

const faqs = [
  { q: "How long does delivery take?", a: "Standard delivery takes 2–4 business days. Express delivery arrives the next business day when ordered before 2 PM." },
  { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries. Duties and taxes are calculated at checkout so there are no surprises on delivery." },
  { q: "Can I change or cancel my order?", a: "Orders can be changed or cancelled within 1 hour of being placed. Contact our team and we'll take care of it." },
  { q: "Is my wishlist saved?", a: "Your wishlist and cart are saved in your browser, so they're still there when you come back on the same device." },
  { q: "Do you offer gift wrapping?", a: "Every order ships in our signature gift-ready box. Add a handwritten note for free at checkout." },
];

export default function HelpPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-14 text-center lg:py-20">
          <span className="eyebrow justify-center">Help centre</span>
          <h1 className="mt-4 font-display text-5xl font-medium sm:text-6xl">How can we help?</h1>
          <p className="mx-auto mt-4 max-w-lg text-ink-soft">Answers to common questions, plus our shipping and returns policies.</p>
        </div>
      </section>

      <div className="container-x grid gap-16 py-16 lg:grid-cols-[1fr_1fr] lg:py-24">
        <section id="faq" className="scroll-mt-28">
          <h2 className="font-display text-4xl font-medium">Frequently asked</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mist text-lg leading-none text-emerald-900 transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="space-y-10">
          <section id="shipping" className="scroll-mt-28 rounded-2xl border border-line p-7">
            <h2 className="flex items-center gap-3 font-display text-3xl font-medium"><Truck className="h-6 w-6 text-gold-dark" aria-hidden />Shipping</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>Free standard shipping on orders over $150.</li>
              <li>Standard (2–4 days): $9.95 under $150.</li>
              <li>Express (next business day): $19.00.</li>
              <li>All orders ship in plastic-free, recyclable packaging.</li>
            </ul>
          </section>
          <section id="returns" className="scroll-mt-28 rounded-2xl border border-line p-7">
            <h2 className="flex items-center gap-3 font-display text-3xl font-medium"><RotateCcw className="h-6 w-6 text-gold-dark" aria-hidden />Returns</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>Free returns and exchanges within 30 days.</li>
              <li>Items must be unused and in original packaging.</li>
              <li>Refunds are issued within 5 business days of receipt.</li>
              <li>Every product carries a 2-year quality warranty.</li>
            </ul>
          </section>
        </div>
      </div>

      <section id="contact" className="scroll-mt-28 bg-mist/60 py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-3 font-display text-4xl font-medium">We&apos;d love to hear from you</h2>
            <p className="mt-3 text-ink-soft">Our client care team replies within one business day.</p>
            <ul className="mt-8 space-y-4 text-sm text-ink-soft">
              <li className="flex gap-3"><MapPin className="h-5 w-5 text-emerald-800" aria-hidden />18 Atelier Lane, Design District</li>
              <li className="flex gap-3"><Phone className="h-5 w-5 text-emerald-800" aria-hidden />+1 (555) 014-2290</li>
              <li className="flex gap-3"><Mail className="h-5 w-5 text-emerald-800" aria-hidden />hello@lumina.example</li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
