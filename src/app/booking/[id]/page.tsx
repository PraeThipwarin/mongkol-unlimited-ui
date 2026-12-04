import { Suspense } from "react";
import { notFound } from "next/navigation";
import { providers } from "@/lib/mock-data";
import { BookingFlow } from "./booking-flow";

export function generateStaticParams() {
  return providers.map((provider) => ({ id: provider.id }));
}

async function BookingContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { id } = await params;
  const { service } = await searchParams;
  const provider = providers.find((entry) => entry.id === id);
  if (!provider) notFound();

  return <BookingFlow provider={provider} initialServiceId={service} />;
}

export default function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-3xl px-4 py-8">
          <div className="card h-64 animate-pulse" />
        </div>
      }
    >
      <BookingContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
