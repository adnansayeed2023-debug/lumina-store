export default function Loading() {
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-2 lg:py-14" role="status" aria-label="Loading product">
      <div className="skeleton aspect-[4/5] rounded-3xl" />
      <div className="space-y-4 pt-4">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-12 w-3/4 rounded-lg" />
        <div className="skeleton h-6 w-32 rounded" />
        <div className="skeleton h-24 w-full rounded-lg" />
        <div className="skeleton h-12 w-full rounded-full" />
      </div>
    </div>
  );
}
