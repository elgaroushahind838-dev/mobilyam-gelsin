import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SEED_SUBTYPES } from "@/lib/subtypes";
import { getStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import CategoryView from "./view";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tur?: string }>;
}) {
  const { slug } = await params;
  const { tur } = await searchParams;
  if (!CATEGORIES.some((item) => item.slug === slug)) notFound();
  if (tur) {
    try {
      const subtypes = await getStore().listSubtypes(slug);
      if (!subtypes.some((item) => item.slug === tur)) notFound();
    } catch {
      if (!SEED_SUBTYPES.some((item) => item.roomSlug === slug && item.slug === tur)) notFound();
    }
  }
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#faf9f6]" />}>
      <CategoryView />
    </Suspense>
  );
}
