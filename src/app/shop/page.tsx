import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "./ShopClient";
import { ProductGridSkeleton } from "./ProductGridSkeleton";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse the full Lumina Store collection of watches, audio, bags, fragrance, home and apparel.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <ShopClient />
    </Suspense>
  );
}
