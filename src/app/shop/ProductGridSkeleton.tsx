import { ProductCardSkeleton } from "@/components/ProductCard";

export function ProductGridSkeleton() {
  return (
    <div className="container-x py-12" role="status" aria-label="Loading products">
      <div className="skeleton h-10 w-64 rounded-lg" />
      <div className="skeleton mt-4 h-4 w-96 max-w-full rounded" />
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
