import { SITE, isLocale } from "@/lib/seo/site";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import RelatedLinks from "@/components/RelatedLinks";
import { labels, dirClass } from "@/lib/i18n/labels";
import { GLOSSARY } from "@/lib/content/glossary";
import { definedTermSetSchema } from "@/lib/seo/definedterm-schema";

type Params = { locale: string };


export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;
  const t = labels(locale);

  const base = SITE.url.replace(/\/$/, "");
  const url = `${base}/${locale}/glossary`;

  const schema = definedTermSetSchema({
    name: "Radio Recording Engineering Glossary",
    description:
      "Engineering glossary for VHF/UHF acquisition, IP gateway integration, synchronization, and evidence-grade recording concepts.",
    url,
  });

  return (
    <div className={`space-y-10 max-w-4xl ${dirClass(locale)}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <BreadcrumbSchema
        items={[
          { name: t.home, url: `${base}/${locale}` },
          { name: "Glossary", url },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Engineering Glossary</h1>
        <p className="opacity-80">
          Semantic reference terms used across architecture, RF/IP integration, integrity validation and export workflows.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {GLOSSARY.map((term) => (
          <a key={term.slug} href={`/${locale}/glossary/${term.slug}`} className="card hover:bg-white/10 transition-colors">
            <div className="text-lg font-semibold">{term.term}</div>
            <div className="text-sm opacity-80 mt-2">{term.short}</div>
          </a>
        ))}
      </div>

      <RelatedLinks locale={locale} pageKey="telsiz-kayit-sistemi" />
    </div>
  );
}
