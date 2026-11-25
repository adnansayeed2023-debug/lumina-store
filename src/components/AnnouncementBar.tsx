import { Truck, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

const messages = [
  { icon: Truck, text: "Free express shipping on orders over $150" },
  { icon: RotateCcw, text: "30-day free returns & exchanges" },
  { icon: Sparkles, text: "Winter Edit: up to 20% off selected pieces" },
  { icon: ShieldCheck, text: "2-year warranty on every watch & audio product" },
];

export default function AnnouncementBar() {
  const row = [...messages, ...messages];
  return (
    <div className="overflow-hidden bg-emerald-950 text-[0.72rem] font-medium tracking-wide text-emerald-50">
      <div className="flex w-max animate-marquee gap-12 py-2.5 hover:[animation-play-state:paused]">
        {row.map(({ icon: Icon, text }, i) => (
          <span key={i} className="inline-flex items-center gap-2" aria-hidden={i >= messages.length}>
            <Icon className="h-3.5 w-3.5 text-gold" aria-hidden />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
