import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gem, Leaf, Recycle, Users } from "lucide-react";
import HeroArt from "@/components/HeroArt";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Lumina Store designs fewer, better things: honest materials, artisan workshops and timeless design.",
};

const stats = [
  { v: "2019", l: "Founded" },
  { v: "12", l: "Partner workshops" },
  { v: "50k+", l: "Customers worldwide" },
  { v: "100%", l: "Plastic-free packaging" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-x grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="eyebrow">Our story</span>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.02] sm:text-7xl">
              Made with intention, <em className="text-emerald-800">built to last.</em>
            </h1>
            <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
              Lumina began with a simple frustration: beautiful things rarely lasted, and lasting things were rarely beautiful. We set out to design everyday objects that are both, working directly with skilled makers and cutting out the middlemen.
            </p>
            <Link href="/shop" className="btn btn-primary mt-8">
              Shop the collection <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="overflow-hidden rounded-[2rem]">
            <HeroArt className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <dl className="container-x grid grid-cols-2 gap-8 py-12 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}>
              <dd className="font-display text-5xl text-emerald-900">{s.v}</dd>
              <dt className="mt-1 text-sm text-muted">{s.l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x py-20 lg:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Gem, t: "Design first", d: "Every piece is designed in our studio and refined through dozens of prototypes." },
            { icon: Users, t: "Fair partnerships", d: "We work with 12 family-run workshops and pay above living wage." },
            { icon: Leaf, t: "Honest materials", d: "Full-grain leather, recycled metals, organic cotton and natural wax." },
            { icon: Recycle, t: "Circular by default", d: "Free repairs and a take-back program keep products in use for longer." },
          ].map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full rounded-2xl border border-line p-7 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(6,46,34,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-800">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="mt-5 font-display text-2xl">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
