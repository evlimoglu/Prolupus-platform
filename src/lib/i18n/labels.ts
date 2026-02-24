import { SITE, type Locale } from "@/lib/seo/site";

/**
 * SEO hedefi için: UI label'ları yüzünden build kırılmasın.
 * - Her t.someKey kullanımı TS'te geçerli olsun (index signature).
 * - Eksik çeviriler EN fallback alsın.
 */
export type Labels = {
  languageDir: "ltr" | "rtl";
  [key: string]: string | "ltr" | "rtl";
};

const L: Record<Locale, Labels> = {
  tr: {
    languageDir: "ltr",
    home: "Ana Sayfa",
    appNotes: "Uygulama Notları",
    changelog: "Değişiklik Kaydı",
    benchmarks: "Benchmarklar",
    related: "İlgili Teknik Dokümanlar",
    technicalSummary: "Teknik Özet",

    // sık kullanılan başlıklar
    commercial: "Ticari",
    compliance: "Uyumluluk",
    documentation: "Dokümantasyon",
    contact: "İletişim",
    multiChannelArchitecture: "Çok Kanallı Kayıt Mimarisi",

    // navigation
    platforms: "Platformlar",
    markets: "Sektörler",
    resources: "Kaynaklar",
    partners: "İş Ortakları",
    security: "Güvenlik",
    faq: "SSS",
    requestDemo: "Demo iste",

    // footer
    tagline: "Kanıt düzeyinde iletişim platformları.",
    footerExplore: "Keşfet",
    footerLegal: "Yasal",
    disclosurePolicy: "Açıklama politikası",
  },
  en: {
    languageDir: "ltr",
    home: "Home",
    appNotes: "Application Notes",
    changelog: "Changelog",
    benchmarks: "Benchmarks",
    related: "Related Technical Documents",
    technicalSummary: "Technical Summary",

    commercial: "Commercial",
    compliance: "Compliance",
    documentation: "Documentation",
    contact: "Contact",
    multiChannelArchitecture: "Multi-Channel Recording Architecture",

    // navigation
    platforms: "Platforms",
    markets: "Markets",
    resources: "Resources",
    partners: "Partners",
    security: "Security",
    faq: "FAQ",
    requestDemo: "Request demo",

    // footer
    tagline: "Evidence-grade communication platforms.",
    footerExplore: "Explore",
    footerLegal: "Legal",
    disclosurePolicy: "Disclosure policy",
  },
  de: { languageDir: "ltr", home: "Startseite" },
  fr: { languageDir: "ltr", home: "Accueil" },
  ru: { languageDir: "ltr", home: "Главная" },
  ar: {
    languageDir: "rtl",
    home: "الرئيسية",
    technicalSummary: "ملخص تقني",
    commercial: "تجاري",
    compliance: "الامتثال",
    documentation: "التوثيق",
    contact: "اتصال",
    multiChannelArchitecture: "بنية التسجيل متعددة القنوات",

    // footer
    tagline: "منصات اتصال بمستوى أدلة.",
    footerExplore: "استكشف",
    footerLegal: "قانوني",
    disclosurePolicy: "سياسة الإفصاح",
  },
};

export function labels(locale: string): Labels {
  const l = (SITE.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : SITE.defaultLocale;

  // EN fallback + locale override
  const base = L.en;
  const cur = L[l] ?? base;

  return {
    ...base,
    ...cur,
    languageDir: cur.languageDir ?? "ltr",
  };
}

export function dirClass(locale: string) {
  return labels(locale).languageDir === "rtl" ? "rtl" : "ltr";
}
