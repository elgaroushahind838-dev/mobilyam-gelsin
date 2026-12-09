"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type Language = "TR" | "EN" | "AR";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ initialLang = "TR", children }: { initialLang?: Language; children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(initialLang);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setLangState(initialLang);
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.dir = lang === "AR" ? "rtl" : "ltr";
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (lang === "TR" || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return;
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin || url.searchParams.get("lang")) return;
      event.preventDefault();
      url.searchParams.set("lang", lang.toLowerCase());
      const next = `${url.pathname}${url.search}${url.hash}`;
      router.push(next);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lang, router]);

  function setLang(next: Language) {
    setLangState(next);
    const params = new URLSearchParams(window.location.search);
    if (next === "TR") params.delete("lang");
    else params.set("lang", next.toLowerCase());
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage error");
  return context;
}