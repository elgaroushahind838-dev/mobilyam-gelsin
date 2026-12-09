import { CATEGORY_COPY } from "./types";
import { SEED_PRODUCTS } from "./seed-products";

export const SITE_URL = "https://mobilyam-gelsin.com";
export type SeoLang = "tr" | "en" | "ar";

export const NAP = {
  name: "Mobilyam Gelsin",
  phoneDisplay: "+90 551 483 53 22",
  phoneE164: "+905514835322",
  email: "info@mobilyam-gelsin.com",
  streetAddress: "385. Sokak, Yunus Emre Mahallesi",
  postalCode: "34510",
  locality: "İstanbul",
  district: "Esenyurt",
};

export function seoLang(value: string | null | undefined): SeoLang {
  const lang = value?.toLowerCase();
  if (lang === "en" || lang === "ar" || lang === "tr") return lang;
  return "tr";
}

export function uiLang(lang: SeoLang): "TR" | "EN" | "AR" {
  if (lang === "en") return "EN";
  if (lang === "ar") return "AR";
  return "TR";
}

export function absoluteUrl(pathname: string, lang: SeoLang, query?: Record<string, string>): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const url = new URL(path, SITE_URL);
  url.search = "";
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value) url.searchParams.set(key, value);
    }
  }
  if (lang !== "tr") url.searchParams.set("lang", lang);
  return url.toString();
}

type Copy = Record<SeoLang, { title: string; description: string }>;

const HOME: Copy = {
  tr: {
    title: "Gömme Dolap ve Özel Tasarım Mobilya İstanbul | Mobilyam Gelsin",
    description:
      "İstanbul’da gömme gardırop, sürgülü dolap ve kişiye özel mobilya. Mobilyam Gelsin, Esenyurt’taki mobilya atölyesinde yaşam alanınıza göre üretim yapar.",
  },
  en: {
    title: "Fitted Wardrobes and Custom Furniture in Istanbul | Mobilyam Gelsin",
    description:
      "Fitted wardrobes, sliding-door closets, and made-to-measure furniture in Istanbul. Mobilyam Gelsin builds them in its Esenyurt workshop.",
  },
  ar: {
    title: "خزائن مدمجة وأثاث حسب المقاس في إسطنبول | Mobilyam Gelsin",
    description:
      "خزائن ملابس مدمجة وأبواب منزلقة وأثاث بمقاس المساحة في إسطنبول. تصنّعها Mobilyam Gelsin في ورشتها بإسنيورت.",
  },
};

const CATEGORY: Record<string, Copy> = {
  "yatak-odasi": {
    tr: {
      title: "Gardırop Modelleri ve Yatak Odası Takımı İstanbul | Mobilyam Gelsin",
      description:
        "İstanbul’da gardırop modelleri, gömme dolap, başucu komodin ve makyaj masası. Yatak odası takımını atölyemizde ölçüye göre üretiyoruz.",
    },
    en: {
      title: "Bedroom Sets and Wardrobe Models in Istanbul | Mobilyam Gelsin",
      description:
        "Wardrobes, fitted closets, bedside tables, and vanity tables made to measure in Istanbul.",
    },
    ar: {
      title: "أطقم غرف نوم وخزائن في إسطنبول | Mobilyam Gelsin",
      description: "خزائن ملابس وخزائن مدمجة وكومودينو وطاولة زينة بمقاس غرفتك في إسطنبول.",
    },
  },
  "genc-odasi": {
    tr: {
      title: "Ranza ve Genç Odası Mobilyası İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da genç odası için ranza ve kişiye özel mobilya. Ölçüye göre atölyemizde üretilir.",
    },
    en: {
      title: "Bunk Beds and Youth Room Furniture in Istanbul | Mobilyam Gelsin",
      description: "Bunk beds and made-to-measure furniture for youth rooms, built in Istanbul.",
    },
    ar: {
      title: "سرير بطابقين وأثاث غرف شباب في إسطنبول | Mobilyam Gelsin",
      description: "أسرّة بطابقين وأثاث بمقاس غرفة الشباب، يُصنع في إسطنبول.",
    },
  },
  "oturma-odasi": {
    tr: {
      title: "Özel Tasarım Oturma Odası Mobilyası İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da oturma odası için özel tasarım mobilya. Koltuk ve yaşam alanı ölçülerinize göre üretilir.",
    },
    en: {
      title: "Custom Living Room Furniture in Istanbul | Mobilyam Gelsin",
      description: "Living room furniture designed for your space and made in our Istanbul workshop.",
    },
    ar: {
      title: "أثاث غرفة معيشة حسب التصميم في إسطنبول | Mobilyam Gelsin",
      description: "أثاث غرفة جلوس بتصميم خاص، يُصنع في ورشتنا في إسطنبول.",
    },
  },
  "yemek-odasi": {
    tr: {
      title: "Yemek Odası Mobilyası İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da yemek odası mobilyası. Masa ve oturma grubunu atölyemizde yaşam alanınıza göre hazırlıyoruz.",
    },
    en: {
      title: "Dining Room Furniture in Istanbul | Mobilyam Gelsin",
      description: "Dining furniture made to the size of your room in our Istanbul workshop.",
    },
    ar: {
      title: "أثاث غرفة طعام في إسطنبول | Mobilyam Gelsin",
      description: "أثاث غرفة الطعام يُصنع في إسطنبول وفق مقاس المساحة.",
    },
  },
  ofis: {
    tr: {
      title: "Çalışma Odası Mobilyası İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da çalışma odası mobilyası ve çalışma masası. Kişiye özel ölçüyle atölyemizde üretilir.",
    },
    en: {
      title: "Study Room Furniture in Istanbul | Mobilyam Gelsin",
      description: "Desks and study furniture made to measure in Istanbul.",
    },
    ar: {
      title: "أثاث غرفة المكتب في إسطنبول | Mobilyam Gelsin",
      description: "مكاتب وأثاث غرفة الدراسة بمقاس المكان، من ورشتنا في إسطنبول.",
    },
  },
  portmanto: {
    tr: {
      title: "Portmanto İstanbul | Özel Ölçü Mobilya | Mobilyam Gelsin",
      description: "İstanbul’da giriş holü için portmanto. Özel ölçü mobilya olarak atölyemizde üretilir.",
    },
    en: {
      title: "Hall Stands in Istanbul | Made-to-Measure | Mobilyam Gelsin",
      description: "Entryway hall stands built to your measurements in Istanbul.",
    },
    ar: {
      title: "وحدات مدخل في إسطنبول | Mobilyam Gelsin",
      description: "وحدات مدخل بمقاس البهو، تُصنع في إسطنبول.",
    },
  },
};

const PACKAGES: Record<string, Copy> = {
  ekonomik: {
    tr: {
      title: "Ekonomik Düğün Paketi Mobilya İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da ekonomik çeyiz ve düğün paketi: yatak odası takımı, oturma grubu ve yemek odası. Atölyemizde üretilir.",
    },
    en: {
      title: "Economy Wedding Furniture Package in Istanbul | Mobilyam Gelsin",
      description: "An economy bridal package in Istanbul: a bedroom set, a seating group, and a dining room, made in our workshop.",
    },
    ar: {
      title: "باقة أثاث زفاف اقتصادية في إسطنبول | Mobilyam Gelsin",
      description: "باقة جهاز وزفاف اقتصادية في إسطنبول: طقم غرفة نوم وطقم جلوس وغرفة طعام، تُصنع في ورشتنا.",
    },
  },
  standart: {
    tr: {
      title: "Standart Çeyiz Paketi Mobilya İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da standart düğün paketi mobilyası. Yatak odası, oturma ve yemek odasını birlikte hazırlıyoruz.",
    },
    en: {
      title: "Standard Wedding Furniture Package in Istanbul | Mobilyam Gelsin",
      description: "A standard wedding furniture package in Istanbul. We prepare the bedroom, seating, and dining room together.",
    },
    ar: {
      title: "باقة أثاث زفاف قياسية في إسطنبول | Mobilyam Gelsin",
      description: "باقة زفاف قياسية في إسطنبول. نجهّز غرفة النوم والجلوس والطعام معاً.",
    },
  },
  premium: {
    tr: {
      title: "Premium Düğün Paketi Mobilya İstanbul | Mobilyam Gelsin",
      description: "İstanbul’da premium çeyiz paketi. Özel tasarım yatak odası, oturma grubu ve yemek odası atölyemizde üretilir.",
    },
    en: {
      title: "Premium Wedding Furniture Package in Istanbul | Mobilyam Gelsin",
      description: "A premium bridal package in Istanbul. A custom bedroom, seating group, and dining room, made in our workshop.",
    },
    ar: {
      title: "باقة أثاث زفاف مميزة في إسطنبول | Mobilyam Gelsin",
      description: "باقة جهاز مميزة في إسطنبول. غرفة نوم بتصميم خاص وطقم جلوس وغرفة طعام، تُصنع في ورشتنا.",
    },
  },
};

const CATEGORY_INTRO: Record<string, Record<SeoLang, string>> = {
  "yatak-odasi": {
    tr: "Yatak odası takımı, gardırop modelleri, başucu komodin ve makyaj masasını İstanbul’daki atölyemizde ölçüye göre üretiyoruz.",
    en: "Bedroom sets, wardrobes, bedside tables, and vanity tables are made to measure in our Istanbul workshop.",
    ar: "نصنع أطقم غرف النوم والخزائن والكومودينو وطاولة الزينة في إسطنبول وفق المقاس.",
  },
  "genc-odasi": {
    tr: "Genç odası için ranza ve kişiye özel mobilyayı İstanbul’da, odanın ölçüsüne göre hazırlıyoruz.",
    en: "Bunk beds and made-to-measure pieces for youth rooms, built in Istanbul.",
    ar: "أسرّة بطابقين وأثاث بمقاس غرفة الشباب، من ورشتنا في إسطنبول.",
  },
  "oturma-odasi": {
    tr: "Oturma odası için özel tasarım mobilyayı İstanbul’daki mobilya atölyemizde üretiyoruz.",
    en: "Custom living room furniture, made in our Istanbul workshop.",
    ar: "أثاث غرفة معيشة بتصميم خاص، يُصنع في ورشتنا في إسطنبول.",
  },
  "yemek-odasi": {
    tr: "Yemek odası mobilyasını İstanbul’da, mekânınızın ölçüsüne göre imal ediyoruz.",
    en: "Dining furniture manufactured in Istanbul to the size of your room.",
    ar: "أثاث غرفة الطعام يُصنع في إسطنبول وفق مقاس المكان.",
  },
  ofis: {
    tr: "Çalışma odası mobilyasını İstanbul’da, masanızın duracağı ölçüye göre üretiyoruz.",
    en: "Study furniture in Istanbul, built to the space where the desk will stand.",
    ar: "أثاث غرفة المكتب في إسطنبول، بمقاس المكان الذي يوضع فيه المكتب.",
  },
  portmanto: {
    tr: "Portmantoyu İstanbul’da, giriş holünüzün ölçüsüne göre üretiyoruz.",
    en: "Hall stands in Istanbul, made to the size of your entryway.",
    ar: "وحدات المدخل في إسطنبول، بمقاس بهو الدخول.",
  },
};

export function categoryIntro(slug: string, lang: SeoLang): string {
  return CATEGORY_INTRO[slug]?.[lang] ?? "";
}

const PRIVACY: Copy = {
  tr: {
    title: "Gizlilik Politikası | Mobilyam Gelsin",
    description: "Mobilyam Gelsin sitesinde analitik, WhatsApp iletişimi ve atölye bilgileri. Vitrinde Facebook pikseli yoktur.",
  },
  en: {
    title: "Privacy Policy | Mobilyam Gelsin",
    description: "Analytics, WhatsApp contact, and workshop details for Mobilyam Gelsin. The storefront does not run a Facebook pixel.",
  },
  ar: {
    title: "سياسة الخصوصية | Mobilyam Gelsin",
    description: "تحليلات الزيارات والتواصل عبر واتساب ومعلومات الورشة. لا يعمل بكسل فيسبوك على واجهة الموقع.",
  },
};

function focus(tr: string, en: string, ar: string, trTail: string, enTail: string, arTail: string) {
  return {
    tr: { titleBit: tr, tail: trTail },
    en: { titleBit: en, tail: enTail },
    ar: { titleBit: ar, tail: arTail },
  };
}

function productFocus(slug: string, categorySlug: string, subtype = ""): Record<SeoLang, { titleBit: string; tail: string }> {
  if (categorySlug === "oturma-odasi" || subtype === "koltuk" || subtype === "orta-sehpa" || subtype === "tv-unitesi") {
    return focus(
      "Oturma Odası Mobilyası İstanbul",
      "Living Room Furniture in Istanbul",
      "أثاث غرفة معيشة في إسطنبول",
      "Koltuk takımı, İstanbul’daki atölyemizde ölçüye göre üretilir.",
      "A seating set made to measure in our Istanbul workshop.",
      "طقم جلوس يُصنع حسب المقاس في ورشتنا في إسطنبول.",
    );
  }
  if (categorySlug === "yemek-odasi" || subtype === "yemek-masasi" || subtype === "vitrin") {
    return focus(
      "Yemek Odası Mobilyası İstanbul",
      "Dining Furniture in Istanbul",
      "أثاث غرفة طعام في إسطنبول",
      "Yemek masası, İstanbul’da mekân ölçüsüne göre üretilir.",
      "A dining piece made to the size of the room in Istanbul.",
      "قطعة لغرفة الطعام تُصنع في إسطنبول وفق مقاس المكان.",
    );
  }
  if (categorySlug === "ofis" || subtype === "calisma-masasi" || subtype === "kitaplik") {
    if (subtype === "kitaplik" || slug.includes("kitaplik")) {
      return focus(
        "Kitaplık İstanbul",
        "Bookcase in Istanbul",
        "مكتبة في إسطنبول",
        "Kitaplık, İstanbul’daki atölyemizde ölçüye göre üretilir.",
        "A bookcase made to measure in our Istanbul workshop.",
        "مكتبة تُصنع حسب المقاس في ورشتنا في إسطنبول.",
      );
    }
    return focus(
      "Çalışma Masası İstanbul",
      "Desk in Istanbul",
      "مكتب في إسطنبول",
      "Çalışma masası, İstanbul’daki atölyemizde üretilir.",
      "A desk made in our Istanbul workshop.",
      "مكتب يُصنع في ورشتنا في إسطنبول.",
    );
  }
  if (categorySlug === "portmanto" || subtype === "portmanto" || subtype === "ayakkabilik") {
    return focus(
      "Portmanto İstanbul",
      "Hall Stand in Istanbul",
      "وحدة مدخل في إسطنبول",
      "Giriş için portmanto, İstanbul’da özel ölçüyle üretilir.",
      "An entryway hall stand made to measure in Istanbul.",
      "وحدة مدخل بمقاس البهو، من إسطنبول.",
    );
  }
  if (categorySlug === "genc-odasi" || subtype === "ranza" || subtype === "genc-gardrop") {
    if (subtype === "genc-gardrop" || (slug.includes("dolap") && !slug.includes("ranza"))) {
      return focus(
        "Genç Odası Gardırop İstanbul",
        "Youth Room Wardrobe in Istanbul",
        "خزانة غرفة شباب في إسطنبول",
        "Genç odası gardırobu, İstanbul’da odaya göre üretilir.",
        "A wardrobe for a youth room, made to the room in Istanbul.",
        "خزانة لغرفة الشباب، تُصنع في إسطنبول وفق الغرفة.",
      );
    }
    return focus(
      "Ranza İstanbul",
      "Bunk Bed in Istanbul",
      "سرير بطابقين في إسطنبول",
      "Genç odası için ranza, İstanbul’da kişiye özel üretilir.",
      "A bunk bed for a youth room, made to order in Istanbul.",
      "سرير بطابقين لغرفة الشباب، يُصنع حسب الطلب في إسطنبول.",
    );
  }
  if (slug.includes("surgulu")) {
    return focus(
      "Sürgülü Dolap İstanbul",
      "Sliding Wardrobe in Istanbul",
      "خزانة منزلقة في إسطنبول",
      "Sürgülü gardırop, İstanbul’daki atölyemizde ölçüye göre üretilir.",
      "A sliding-door wardrobe made to measure in Istanbul.",
      "خزانة بأبواب منزلقة تُصنع حسب المقاس في إسطنبول.",
    );
  }
  if (subtype === "makyaj-masasi" || slug.includes("makyaj")) {
    return focus(
      "Makyaj Masası İstanbul",
      "Vanity Table in Istanbul",
      "طاولة زينة في إسطنبول",
      "Makyaj masası, İstanbul’da yatak odanıza göre üretilir.",
      "A vanity table made for your bedroom in Istanbul.",
      "طاولة زينة لغرفة النوم، تُصنع في إسطنبول.",
    );
  }
  if (subtype === "komodin" || slug.includes("komodin")) {
    return focus(
      "Komodin İstanbul",
      "Nightstand in Istanbul",
      "كومودينو في إسطنبول",
      "Başucu komodin, yatak odası için İstanbul’daki atölyemizde üretilir.",
      "A bedside table made for the bedroom in Istanbul.",
      "كومودينو بجانب السرير، يُصنع في إسطنبول.",
    );
  }
  if (subtype === "sifonyer" || slug.includes("sifonyer")) {
    return focus(
      "Şifonyer İstanbul",
      "Dresser in Istanbul",
      "تسريحة في إسطنبول",
      "Şifonyer, İstanbul’da yatak odası için üretilir.",
      "A dresser made for the bedroom in Istanbul.",
      "تسريحة لغرفة النوم، تُصنع في إسطنبول.",
    );
  }
  if (subtype === "yatak" || slug.includes("baza") || (slug.includes("yatak") && !slug.includes("dolap"))) {
    return focus(
      "Yatak Odası Takımı İstanbul",
      "Bedroom Furniture in Istanbul",
      "أثاث غرفة نوم في إسطنبول",
      "Yatak odası için parça, İstanbul’daki atölyemizde üretilir.",
      "A bedroom piece made in our Istanbul workshop.",
      "قطعة لغرفة النوم، تُصنع في إسطنبول.",
    );
  }
  if (categorySlug === "yatak-odasi") {
    return focus(
      "Gardırop İstanbul",
      "Wardrobe in Istanbul",
      "خزانة ملابس في إسطنبول",
      "Gardırop, İstanbul’da yatak odanıza göre üretilir.",
      "A wardrobe made for your bedroom in Istanbul.",
      "خزانة ملابس لغرفة النوم، تُصنع في إسطنبول.",
    );
  }
  return focus(
    "Özel Tasarım Mobilya İstanbul",
    "Custom Furniture in Istanbul",
    "أثاث حسب التصميم في إسطنبول",
    "Kişiye özel mobilya, İstanbul’daki atölyemizde üretilir.",
    "Made-to-measure furniture from our Istanbul workshop.",
    "أثاث بمقاس المكان، من ورشة إسطنبول.",
  );
}

function knownProduct(slug: string) {
  return SEED_PRODUCTS.find((item) => item.slug === slug);
}

export function pageCopy(
  pathname: string,
  lang: SeoLang,
  productName?: string,
  productDescription?: string,
  categorySlug?: string,
  subtypeSlug?: string,
): { title: string; description: string } {
  if (pathname === "/" || pathname === "") return HOME[lang];
  if (pathname === "/gizlilik") return PRIVACY[lang];
  const category = pathname.match(/^\/kategori\/([^/]+)\/?$/);
  if (category && CATEGORY[category[1]]) return CATEGORY[category[1]][lang];
  const pack = pathname.match(/^\/paket\/([^/]+)\/?$/);
  if (pack) return packageCopy(pack[1], lang, productName, productDescription);
  const product = pathname.match(/^\/urun\/([^/]+)\/?$/);
  if (product) {
    const item = knownProduct(product[1]);
    const name = productName || item?.name || "Mobilyam Gelsin";
    const room = categorySlug || item?.categorySlug || "";
    const detail = productFocus(product[1], room, subtypeSlug || item?.subtypeSlug || "");
    const description = productDescription || item?.description || detail[lang].tail;
    const bit = detail[lang].titleBit;
    const lead = bit.split(" ")[0]?.toLocaleLowerCase("tr") ?? "";
    const title = lead && name.toLocaleLowerCase("tr").includes(lead)
      ? `${name} İstanbul | Mobilyam Gelsin`
      : `${name} | ${bit} | Mobilyam Gelsin`;
    return {
      title,
      description: `${description} ${detail[lang].tail}`,
    };
  }
  return HOME[lang];
}

export function packageCopy(slug: string, lang: SeoLang, name?: string, description?: string) {
  if (PACKAGES[slug]) return PACKAGES[slug][lang];
  const suffix = lang === "en" ? "Wedding Package in Istanbul" : lang === "ar" ? "باقة زفاف في إسطنبول" : "Düğün Paketi İstanbul";
  return {
    title: `${name || slug} | ${suffix} | Mobilyam Gelsin`,
    description: description || "",
  };
}

export function ogAlt(lang: SeoLang) {
  if (lang === "en") return "Mobilyam Gelsin — fitted wardrobes and custom furniture in Istanbul";
  if (lang === "ar") return "Mobilyam Gelsin — خزائن مدمجة وأثاث حسب المقاس في إسطنبول";
  return "Mobilyam Gelsin — İstanbul’da gömme dolap ve özel tasarım mobilya";
}

export function categoryName(slug: string, lang: SeoLang): string {
  const copy = CATEGORY_COPY[slug as keyof typeof CATEGORY_COPY];
  if (!copy) return slug;
  return copy[uiLang(lang)];
}
