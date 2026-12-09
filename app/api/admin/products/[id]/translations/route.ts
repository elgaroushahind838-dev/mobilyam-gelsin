import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { invalidId } from "@/lib/schemas";
import { getStore, StoreUnavailable } from "@/lib/store";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length > max ? "" : trimmed;
}

function revalidateProduct(product: Product) {
  revalidatePath("/");
  revalidatePath(`/urun/${product.slug}`);
  revalidatePath(`/kategori/${product.categorySlug}`);
  revalidatePath("/sitemap.xml");
}

export async function PATCH(request: Request, context: Context) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Giriş gerekli" }, { status: 401 });
  }
  const { id } = await context.params;
  if (invalidId(id)) return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  const record = body as Record<string, unknown>;
  const nameEn = text(record.name_en, 300);
  const nameAr = text(record.name_ar, 300);
  const descriptionEn = text(record.description_en, 8000);
  const descriptionAr = text(record.description_ar, 8000);
  if (!nameEn || !nameAr || !descriptionEn || !descriptionAr) {
    return NextResponse.json({ error: "İngilizce ve Arapça ad ve açıklama gerekli." }, { status: 400 });
  }
  try {
    const product = await getStore().updateProductTranslations(id, {
      nameEn,
      nameAr,
      descriptionEn,
      descriptionAr,
    });
    if (!product) return NextResponse.json({ error: "Ürün bulunamadı" }, { status: 404 });
    revalidateProduct(product);
    return NextResponse.json({
      product: {
        id: product.id,
        slug: product.slug,
        name_en: product.nameEn,
        description_en: product.descriptionEn,
        name_ar: product.nameAr,
        description_ar: product.descriptionAr,
      },
    });
  } catch (error) {
    if (error instanceof StoreUnavailable) {
      return NextResponse.json({ error: error.message, setup: true }, { status: 503 });
    }
    throw error;
  }
}
