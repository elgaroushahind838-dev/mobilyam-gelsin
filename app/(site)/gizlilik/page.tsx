"use client";

import { useLanguage } from "../../context/LanguageContext";

const copy = {
  TR: {
    title: "Gizlilik Politikası",
    updated: "Son güncelleme: 9 Aralık 2026",
    lead: "Mobilyam Gelsin, İstanbul Esenyurt’taki atölyesinde ölçüye göre mobilya üretir. Bu sayfa, sitede hangi bilgilerin tutulduğunu anlatır.",
    sections: [
      {
        heading: "İletişim",
        body: "Atölye adresi: 385. Sokak, Yunus Emre Mahallesi, Esenyurt, İstanbul. Telefon: +90 551 483 53 22. E-posta: info@mobilyam-gelsin.com. Sipariş ve ölçü için WhatsApp üzerinden de yazabilirsiniz. WhatsApp sohbeti, siparişinizi hazırlamak içindir.",
      },
      {
        heading: "Site ölçümü",
        body: "Sayfa gezintisini anlamak için Vercel Web Analytics ve Vercel Speed Insights kullanırız. Ayrıca kendi kaydımızda sayfa görüntüleme, ürün görüntüleme, WhatsApp ve telefon tıklamaları, dil, cihaz türü ve trafik kaynağı tutulur. Ziyaretçi kimliği, tekrarlayan sayımı ayırmak için kısa bir özet olarak saklanır; ad, telefon veya ödeme bilgisi bu kayıtta yoktur.",
      },
      {
        heading: "Facebook pikseli",
        body: "Vitrin sitesinde bir Facebook (Meta) pikseli çalışmaz. Facebook simgesi yalnızca atölyenin Facebook sayfasına gider. Yönetim panelindeki WhatsApp Business bağlantısı, gelen müşteri yazışmasını sipariş kaydına almak içindir ve site ziyaretçilerini izlemez.",
      },
      {
        heading: "Çerezler ve dil",
        body: "Dil seçiminiz adres çubuğundaki lang parametresinde durur. Yönetim girişi ayrı bir oturum çerezi kullanır ve yalnızca atölye ekibi içindir.",
      },
    ],
  },
  EN: {
    title: "Privacy Policy",
    updated: "Last updated: 9 December 2026",
    lead: "Mobilyam Gelsin makes made-to-measure furniture in its workshop in Esenyurt, Istanbul. This page explains what the site keeps.",
    sections: [
      {
        heading: "Contact",
        body: "Workshop address: 385. Sokak, Yunus Emre Neighbourhood, Esenyurt, Istanbul. Phone: +90 551 483 53 22. Email: info@mobilyam-gelsin.com. You can also write on WhatsApp about an order or a measurement. That chat is for preparing your order.",
      },
      {
        heading: "Site measurement",
        body: "We use Vercel Web Analytics and Vercel Speed Insights to understand visits. Our own record also keeps page views, product views, WhatsApp and phone taps, language, device type, and traffic source. A short visitor hash separates repeat visits. It does not store a name, phone number, or payment detail.",
      },
      {
        heading: "Facebook pixel",
        body: "The public site does not run a Facebook (Meta) pixel. The Facebook icon only opens the workshop’s Facebook page. The WhatsApp Business connection in the admin panel files customer messages into orders. It does not track people browsing the catalog.",
      },
      {
        heading: "Cookies and language",
        body: "Your language choice stays in the lang parameter in the address bar. The admin sign-in uses a separate session cookie, and only the workshop team uses it.",
      },
    ],
  },
  AR: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 9 ديسمبر 2026",
    lead: "تصنع Mobilyam Gelsin الأثاث حسب المقاس في ورشتها في إسنيورت بإسطنبول. توضح هذه الصفحة ما يحتفظ به الموقع.",
    sections: [
      {
        heading: "التواصل",
        body: "عنوان الورشة: 385. Sokak، حي يونس إمره، إسنيورت، إسطنبول. الهاتف: +90 551 483 53 22. البريد: info@mobilyam-gelsin.com. يمكنكم أيضاً الكتابة عبر واتساب بخصوص الطلب أو المقاس. هذه المحادثة لإعداد طلبكم.",
      },
      {
        heading: "قياس الزيارات",
        body: "نستخدم Vercel Web Analytics وVercel Speed Insights لفهم الزيارات. يحتفظ سجلّنا أيضاً بمشاهدات الصفحات والمنتجات، ونقرات واتساب والهاتف، واللغة، ونوع الجهاز، ومصدر الزيارة. يُحفظ ملخص قصير للزائر لتمييز الزيارة المتكررة، دون اسم أو هاتف أو بيانات دفع.",
      },
      {
        heading: "بكسل فيسبوك",
        body: "لا يعمل بكسل فيسبوك (ميتا) على واجهة الموقع. أيقونة فيسبوك تفتح صفحة الورشة فقط. ربط واتساب للأعمال في لوحة الإدارة يحوّل رسائل الزبائن إلى سجل طلبات، ولا يتتبع من يتصفح الكتالوج.",
      },
      {
        heading: "ملفات الارتباط واللغة",
        body: "يبقى اختيار اللغة في معامل lang في شريط العنوان. يستخدم دخول الإدارة ملفاً منفصلاً للجلسة، وهو لفريق الورشة فقط.",
      },
    ],
  },
};

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 pb-24 pt-32 text-[#2a241e]">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl">{t.title}</h1>
        <p className="mt-3 text-sm text-[#8c7f73]">{t.updated}</p>
        <p className="mt-6 text-base leading-relaxed text-[#52525b]">{t.lead}</p>
        <div className="mt-10 space-y-8">
          {t.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl">{section.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#52525b]"><bdi dir="auto">{section.body}</bdi></p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
