import { notFound } from "next/navigation";
import { SEED_PACKAGES } from "@/lib/seed-packages";
import { getStore } from "@/lib/store";
import PackageView from "./view";

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const item = await getStore().getPackage(slug);
    if (!item?.active) notFound();
  } catch {
    if (!SEED_PACKAGES.some((item) => item.active && item.slug === slug)) notFound();
  }
  return <PackageView />;
}
