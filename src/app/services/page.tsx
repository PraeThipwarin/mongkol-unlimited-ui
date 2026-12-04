import { Suspense } from "react";
import { ServicesView } from "./services-view";

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <div className="card h-40 animate-pulse" />
        </div>
      }
    >
      <ServicesView />
    </Suspense>
  );
}
