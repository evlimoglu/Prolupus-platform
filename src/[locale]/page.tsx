import type { Metadata } from "next";
import Link from "next/link";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = { locale: string };
export async function generateMetadata({
  params,
}: {
          params: Promise<{ locale: string }>;
        }): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const locale = (isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/",
    title: "Prolupus",
    description: "Evidence-grade communication platforms.",
  });
}

export default async function HomePage({
  params,
}: {
          params: Promise<{ locale: string }>;
        }) {
    const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : SITE.defaultLocale;

  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            Evidence-grade communication platforms
          </h1>
          <p className="text-base sm:text-lg opacity-85">
            Secure, verifiable, and operationally deployable integrity systems for real-world environments.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link className="btn" href={`/${locale}/platforms`}>Explore platforms</Link>
            <Link className="btn" href={`/${locale}/resources`}>Read resources</Link>
            <Link className="btn" href={`/${locale}/commercial`}>Request demo</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="card">
          <div className="text-sm font-semibold opacity-90">Integrity</div>
          <div className="mt-2 text-sm opacity-80">
            Per-record verification and export artifacts designed for controlled validation workflows.
          </div>
          <div className="mt-4">
            <Link className="underline-offset-4 hover:underline" href={`/${locale}/engineering/hash-integrity`}>
              Learn more →
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="text-sm font-semibold opacity-90">Time</div>
          <div className="mt-2 text-sm opacity-80">
            Synchronization strategies (GPS/NTP/PTP) and drift tolerance targets for audit-grade ordering.
          </div>
          <div className="mt-4">
            <Link className="underline-offset-4 hover:underline" href={`/${locale}/documentation/time-synchronization`}>
              Documentation →
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="text-sm font-semibold opacity-90">Markets</div>
          <div className="mt-2 text-sm opacity-80">
            Vertical-specific positioning pages designed to rank and convert.
          </div>
          <div className="mt-4">
            <Link className="underline-offset-4 hover:underline" href={`/${locale}/markets`}>
              Browse markets →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
