import { Suspense } from "react";
import { ShopView } from "./shop-view";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <ShopView />
    </Suspense>
  );
}
