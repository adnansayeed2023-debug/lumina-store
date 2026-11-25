export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <span className="relative h-12 w-12">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30" />
        <span className="absolute inset-2 rounded-full bg-emerald-900" />
      </span>
    </div>
  );
}
