import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { getStore, StoreUnavailable } from "@/lib/store";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

function copied(value: string, turkish: string) {
  const text = value.trim();
  return !text || text === turkish.trim();
}

function needsTranslation(product: Product) {
  return (
    copied(product.nameEn, product.name) ||
    copied(product.nameAr, product.name) ||
    copied(product.descriptionEn, product.description) ||
    copied(product.descriptionAr, product.description)
  );
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Giriş gerekli" }, { status: 401 });
  }
  try {
    const products = (await getStore().listProducts()).filter(needsTranslation).map((product) => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      description: product.description,
      category: { slug: product.categorySlug, label: product.categoryLabel },
      name_en: product.nameEn,
      description_en: product.descriptionEn,
      name_ar: product.nameAr,
      description_ar: product.descriptionAr,
    }));
    return NextResponse.json({ products });
  } catch (error) {
    if (error instanceof StoreUnavailable) {
      return NextResponse.json({ error: error.message, setup: true }, { status: 503 });
    }
    throw error;
  }
}
