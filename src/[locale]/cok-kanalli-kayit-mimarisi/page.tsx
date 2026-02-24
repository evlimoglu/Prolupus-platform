import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, dirClass } from "@/lib/i18n/labels";
import RelatedLinks from "@/components/RelatedLinks";
import TechnicalTable from "@/components/TechnicalTable";
import ProseWithReferencedTerms from "@/components/ProseWithReferencedTerms";

type Params = { locale: string };

const CONTENT = [
  "Çok kanallı kayıt mimarisi, farklı kaynaklardan (SIP/VoIP, analog/dijital radyo, gateway, trunk) gelen ses akışlarının tek bir kanıt zinciri içinde toplanmasını hedefler.",
  "Agresif operasyonel senaryolarda en büyük riskler; zaman referansı sapmaları, paket kaybı/jitter etkileri ve kanal bazlı metadata tutarlılığıdır.",
  "Bu mimaride; merkezi olmayan toplayıcılar (edge) + doğrulama/indeksleme katmanı (core) ayrımı, yatay ölçeklenebilirliği ve arıza izolasyonunu kolaylaştırır.",
  "Arama ve delil üretimi için; kayıt segmentleme, kanal kimliği, oturum korelasyonu ve export doğrulaması gibi katmanların birlikte tasarlanması gerekir.",
];
export async function generateMetadata({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/cok-kanalli-kayit-mimarisi",
    title: "Çok Kanallı Kayıt Mimarisi | Prolupus",
    description:
      "Çok kanallı kayıt mimarisinin ölçeklenebilirlik, zaman senkronu, metadata tutarlılığı ve arama/kanıt üretimi açısından teknik özeti.",
  });
}

export default async function Page({ params }: { params: Promise<Promise<Promise<Promise<Promise<Promise<Promise<Params>>>>>>> }) {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  return (
    <div className={`space-y-10 max-w-3xl ${dirClass(locale)}`}>
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.multiChannelArchitecture}</h1>
        <p className="opacity-80">
          Zaman senkronu, kanal korelasyonu ve arama/kanıt üretimi için teknik mimari yaklaşım.
        </p>
      </header>

      <TechnicalTable
        title={t.technicalSummary}
        rows={[
          { key: "Amaç", value: "Çoklu kaynak kayıt korelasyonu", note: "Tekil delil zinciri" },
          { key: "Kritik risk", value: "Zaman sapması / jitter / metadata tutarsızlığı", note: "Index & export etkisi" },
          { key: "Ölçek", value: "Yatay (edge + core)", note: "Arıza izolasyonu" },
        ]}
      />

      <ProseWithReferencedTerms locale={locale} paragraphs={CONTENT} />

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
