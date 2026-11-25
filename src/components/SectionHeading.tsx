import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  href,
  linkLabel,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  href?: string;
  linkLabel?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 flex flex-col gap-4 sm:mb-12 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-xl"}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-3 font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">{title}</h2>
        {text && <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{text}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700">
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </div>
  );
}
