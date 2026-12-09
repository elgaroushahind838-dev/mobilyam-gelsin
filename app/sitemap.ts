import type { MetadataRoute } from "next";
import { absoluteUrl, type SeoLang } from "@/lib/seo-copy";
import { catalogProducts } from "@/lib/seo";
import { getStore } from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import { SEED_PACKAGES } from "@/lib/seed-packages";
import { SEED_SUBTYPES } from "@/lib/subtypes";

export const dynamic = "force-dynamic";

function entry(path: string, priority: number, lastModified: Date, subtype = ""): MetadataRoute.Sitemap[number] {
  const extra = subtype ? { tur: subtype } : undefined;
  const languages = (["tr", "en", "ar"] as SeoLang[]).reduce<Record<string, string>>((acc, lang) => {
    acc[lang] = absoluteUrl(path, lang, extra);
    return acc;
  }, {});
  languages["x-default"] = absoluteUrl(path, "tr", extra);
  return {
    url: absoluteUrl(path, "tr", subtype ? { tur: subtype } : undefined),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
    alternates: { languages },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await catalogProducts();
  let packageSlugs = SEED_PACKAGES.filter((item) => item.active).map((item) => ({ slug: item.slug, at: item.createdAt }));
  try {
    packageSlugs = (await getStore().listPackages())
      .filter((item) => item.active)
      .map((item) => ({ slug: item.slug, at: item.createdAt }));
  } catch {
    packageSlugs = SEED_PACKAGES.filter((item) => item.active).map((item) => ({ slug: item.slug, at: item.createdAt }));
  }
  const now = new Date();
  return [
    entry("/", 1, now),
    entry("/gizlilik", 0.3, now),
    ...CATEGORIES.map((category) => entry(`/kategori/${category.slug}`, 0.8, now)),
    ...SEED_SUBTYPES.map((item) => entry(`/kategori/${item.roomSlug}`, 0.75, now, item.slug)),
    ...packageSlugs.map((item) => entry(`/paket/${item.slug}`, 0.7, item.at ? new Date(item.at) : now)),
    ...products.map((product) => entry(`/urun/${product.slug}`, 0.6, product.createdAt ? new Date(product.createdAt) : now)),
  ];
}
