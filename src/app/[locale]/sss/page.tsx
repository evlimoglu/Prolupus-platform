import { SITE, isLocale } from "@/lib/seo/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FaqSchema from "@/components/seo/FaqSchema";
import RelatedLinks from "@/components/RelatedLinks";

type Params = { locale: string };


export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/sss`;

  const faqs = [
    {
      question: "Telsiz konuşma kayıt sistemi hangi katmanlarda çalışır?",
      answer:
        "Tipik mimari; acquisition (RF/IP), kanal eşleme, zaman referansı hizalama (GPS/NTP/PTP), kayıt hattı (segment/metadata), arşivleme ve doğrulama (validation/audit) katmanlarından oluşur.",
    },
    {
      question: "VHF/UHF RF yakalama ile IP gateway kayıt arasındaki fark nedir?",
      answer:
        "RF yakalama analog veya RF tarafındaki sinyal yoluna göre tasarlanır; IP gateway ise paket tabanlı akış (ör. SIP/RTP benzeri) üzerinden daha deterministik metadata ve ağ güvenliği bileşenleriyle entegre edilir.",
    },
    {
      question: "Çok kanallı kayıt kapasitesi nasıl ölçeklenir?",
      answer:
        "Ölçekleme; paralel write path, backpressure kontrolü, retention-tiering, indeksleme stratejisi ve failure-domain ayrımı ile yapılır. Amaç eşzamanlı yakalamada süreklilik ve aramada düşük gecikmedir.",
    },
    {
      question: "Kayıt bütünlüğü nasıl doğrulanır?",
      answer:
        "Bütünlük modeli; zaman referansı tutarlılığı, doğrulama iş akışı, audit trail ve kontrollü export prensiplerine dayanır. Operasyonel prosedürler ve erişim politikaları teknik katmanla birlikte tasarlanmalıdır.",
    },
    {
      question: "Dağıtık (multi-site) kurulumlarda kritik tasarım noktaları nelerdir?",
      answer:
        "Zaman senkronizasyonu, bağlantı kesintilerine tolerans, yerel buffering, merkezi indeksleme ve replikasyon stratejisi kritik başlıklardır. Tasarım hedefi, kısmi kesintilerde bile kayıt sürekliliğidir.",
    },
    {
      question: "Bu sayfalar neden fiyat paylaşmıyor?",
      answer:
        "Bu dokümantasyon seti ürün fiyat listesi yerine mimari, entegrasyon, doğrulama ve ölçekleme gibi mühendislik parametrelerine odaklanır. Teklif/uygulama kapsamı proje gereksinimlerine göre belirlenir.",
    },
  ];

  return (
    <div className="space-y-12 max-w-4xl">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: `${base}/${locale}` },
          { name: "Engineering FAQ", url },
        ]}
      />

      <FaqSchema url={url} faqs={faqs} />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Engineering FAQ</h1>
        <p className="opacity-80">
          Technical questions around radio voice logging architecture, integration,
          scaling, and integrity validation.
        </p>
      </header>

      <section className="space-y-6">
        {faqs.map((f) => (
          <div key={f.question} className="card">
            <div className="font-semibold">{f.question}</div>
            <div className="text-sm opacity-80 mt-2">{f.answer}</div>
          </div>
        ))}
      </section>

      <RelatedLinks locale={locale} pageKey="sss" />
    </div>
  );
}
