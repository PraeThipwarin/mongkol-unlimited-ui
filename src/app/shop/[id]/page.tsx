import { notFound } from "next/navigation";
import { products } from "@/lib/mock-data";
import { ProductDetail } from "./product-detail";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((entry) => entry.id === id);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
