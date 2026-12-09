import { notFound } from "next/navigation";
import { catalogProducts } from "@/lib/seo";
import ProductView from "./view";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = await catalogProducts();
  if (!products.some((item) => item.slug === slug)) notFound();
  return <ProductView />;
}
