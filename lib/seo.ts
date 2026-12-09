import type { Metadata } from "next";
import { SEED_PRODUCTS } from "./seed-products";
import { absoluteUrl, NAP, ogAlt, packageCopy, pageCopy, seoLang, SITE_URL, uiLang, type SeoLang } from "./seo-copy";
import { publicProduct } from "./seed-products";
import { subtypeSeo } from "./subtypes";
import { getStore } from "./store";
import { CATEGORY_COPY } from "./types";

export async function catalogProducts() {
  try {
    return await getStore().listProducts();
  } catch {
    return SEED_PRODUCTS;
  }
}

export async function metadataFor(pathname: string, langValue: string | null, subtype = ""): Promise<Metadata> {
  const lang = seoLang(langValue);
  const product = await productFromPath(pathname);
  const wedding = await packageFromPath(pathname);
  const focused = subtype ? subtypeSeo(subtype) : null;
  const view = product ? publicProduct(product) : null;
  const ui = uiLang(lang);
  const copy = focused
    ? focused[lang]
    : wedding
    ? packageCopy(wedding.slug, lang, wedding.name[lang], wedding.description[lang] || wedding.bedroomDescription[lang])
    : pageCopy(pathname, lang, view?.name[ui], view?.description[ui], product?.categorySlug, product?.subtypeSlug || "");
  const extra = subtype ? { tur: subtype } : undefined;
  const canonical = absoluteUrl(pathname || "/", lang, extra);
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        tr: absoluteUrl(pathname || "/", "tr", extra),
        en: absoluteUrl(pathname || "/", "en", extra),
        ar: absoluteUrl(pathname || "/", "ar", extra),
        "x-default": absoluteUrl(pathname || "/", "tr", extra),
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: NAP.name,
      title: copy.title,
      description: copy.description,
      locale: lang === "en" ? "en_US" : lang === "ar" ? "ar_AR" : "tr_TR",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: ogAlt(lang) }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
    },
  };
}

export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": ["FurnitureStore", "LocalBusiness"],
    name: NAP.name,
    url: SITE_URL,
    telephone: NAP.phoneE164,
    email: NAP.email,
    image: `${SITE_URL}/images/mobilyamlogo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.streetAddress,
      addressLocality: NAP.locality,
      addressRegion: NAP.locality,
      postalCode: NAP.postalCode,
      addressCountry: "TR",
    },
    areaServed: { "@type": "City", name: "İstanbul" },
  };
}

export async function structuredData(pathname: string, langValue: string | null) {
  const lang = seoLang(langValue);
  const blocks: Record<string, unknown>[] = [localBusiness()];
  const crumbs = await breadcrumbs(pathname, lang);
  if (crumbs) blocks.push(crumbs);
  const product = await productSchema(pathname, lang);
  if (product) blocks.push(product);
  const wedding = await packageFromPath(pathname);
  if (wedding) blocks.push(packageSchema(wedding, lang));
  return blocks;
}

async function packageFromPath(pathname: string) {
  const match = pathname.match(/^\/paket\/([^/]+)\/?$/);
  if (!match) return null;
  try {
    const item = await getStore().getPackage(match[1]);
    return item?.active ? item : null;
  } catch {
    return null;
  }
}

async function productFromPath(pathname: string) {
  const match = pathname.match(/^\/urun\/([^/]+)\/?$/);
  if (!match) return null;
  const products = await catalogProducts();
  return products.find((item) => item.slug === match[1]) ?? null;
}

async function productSchema(pathname: string, lang: SeoLang) {
  const product = await productFromPath(pathname);
  if (!product) return null;
  const view = publicProduct(product);
  const ui = uiLang(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: view.name[ui],
    description: view.description[ui],
    image: product.images.map((src) => (src.startsWith("http") ? src : `${SITE_URL}${src}`)),
    brand: { "@type": "Brand", name: NAP.name },
    category: view.category[ui],
    url: absoluteUrl(`/urun/${product.slug}`, lang),
  };
}

function packageSchema(wedding: NonNullable<Awaited<ReturnType<typeof packageFromPath>>>, lang: SeoLang) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: wedding.name[lang],
    description: wedding.description[lang] || wedding.bedroomDescription[lang],
    brand: { "@type": "Brand", name: NAP.name },
    category: lang === "en" ? "Wedding package" : lang === "ar" ? "باقة زفاف" : "Düğün paketi",
    url: absoluteUrl(`/paket/${wedding.slug}`, lang),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/MadeToOrder",
      url: absoluteUrl(`/paket/${wedding.slug}`, lang),
    },
  };
}

async function breadcrumbs(pathname: string, lang: SeoLang) {
  const items: { name: string; path: string }[] = [{ name: lang === "en" ? "Home" : lang === "ar" ? "الرئيسية" : "Ana Sayfa", path: "/" }];
  const category = pathname.match(/^\/kategori\/([^/]+)\/?$/);
  const productMatch = pathname.match(/^\/urun\/([^/]+)\/?$/);
  const pack = pathname.match(/^\/paket\/([^/]+)\/?$/);
  if (category) {
    const copy = CATEGORY_COPY[category[1] as keyof typeof CATEGORY_COPY];
    items.push({ name: copy ? copy[lang === "en" ? "EN" : lang === "ar" ? "AR" : "TR"] : category[1], path: `/kategori/${category[1]}` });
  } else if (pack) {
    items.push({
      name: lang === "en" ? "Wedding Packages" : lang === "ar" ? "باقات الزفاف" : "Düğün Paketleri",
      path: `/paket/${pack[1]}`,
    });
  } else if (productMatch) {
    const product = await productFromPath(pathname);
    if (product) {
      const copy = CATEGORY_COPY[product.categorySlug as keyof typeof CATEGORY_COPY];
      if (copy) {
        items.push({
          name: copy[lang === "en" ? "EN" : lang === "ar" ? "AR" : "TR"],
          path: `/kategori/${product.categorySlug}`,
        });
      }
      const view = publicProduct(product);
      const ui = lang === "en" ? "EN" : lang === "ar" ? "AR" : "TR";
      const tag = view.tagLabel[ui];
      if (copy && tag && tag !== copy[ui]) {
        items.push({ name: tag, path: `/kategori/${product.categorySlug}` });
      }
      items.push({ name: view.name[ui], path: `/urun/${product.slug}` });
    }
  } else {
    return null;
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, lang),
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
