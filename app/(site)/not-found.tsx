"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

const copy = {
  TR: {
    title: "Sayfa bulunamadı",
    body: "Aradığınız ürün, paket veya koleksiyon yayında değil. Koleksiyonlara dönebilirsiniz.",
    home: "Ana sayfa",
    catalog: "Koleksiyonlar",
  },
  EN: {
    title: "Page not found",
    body: "That product, package, or collection is not on the site. You can go back to the collections.",
    home: "Home",
    catalog: "Collections",
  },
  AR: {
    title: "الصفحة غير موجودة",
    body: "هذا المنتج أو الباقة أو المجموعة غير متاحة على الموقع. يمكنكم العودة إلى المجموعات.",
    home: "الرئيسية",
    catalog: "المجموعات",
  },
};

export default function NotFound() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <main className="min-h-[70vh] bg-[#faf9f6] px-6 pb-24 pt-36 text-[#2a241e]">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-xs font-bold tracking-[0.18em] text-[#8c7f73]">404</p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">{t.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-[#52525b]">{t.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="inline-flex min-h-10 items-center rounded-2xl bg-[#2a241e] px-5 text-sm font-semibold text-white">
            {t.home}
          </Link>
          <Link href="/#koleksiyonlar" className="inline-flex min-h-10 items-center rounded-2xl border border-[#2a241e] px-5 text-sm font-semibold">
            {t.catalog}
          </Link>
        </div>
      </div>
    </main>
  );
}
