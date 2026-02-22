import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = (isLocale(params.locale) ? params.locale : SITE.defaultLocale) as Locale;
  return buildMetadata({
    locale,
    pathname: "/engineering/distributed-integrity",
    title: "Distributed Integrity | Prolupus Engineering",
    description:
      "Active-active parallel write, cluster-level replication, and per-record SHA-256 integrity designed for evidence-grade infrastructures.",
  });
}

export default function DistributedIntegrity({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : SITE.defaultLocale;

  return (
    <div className="space-y-14">
      <header className="space-y-3 max-w-3xl">
        <div className="text-xs text-gray-500">Engineering</div>
        <h1 className="text-3xl font-bold">Distributed Integrity</h1>
        <p className="text-gray-600">
          Integrity is engineered as a system property: parallel write, deterministic ordering,
          independent cryptographic fingerprints and controlled verification.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Write</div>
          <div className="text-lg font-semibold mt-1">Real Parallel Write</div>
          <div className="text-sm text-gray-600 mt-2">Active-active behavior at cluster level.</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Integrity</div>
          <div className="text-lg font-semibold mt-1">Per-record SHA-256</div>
          <div className="text-sm text-gray-600 mt-2">Each artifact independently fingerprinted.</div>
        </div>
        <div className="border rounded-2xl p-6">
          <div className="text-xs text-gray-500">Replication</div>
          <div className="text-lg font-semibold mt-1">Cluster Replication</div>
          <div className="text-sm text-gray-600 mt-2">Validated via internal replication protocol.</div>
        </div>
      </section>

      <section className="border rounded-2xl p-7 space-y-4">
        <h2 className="text-xl font-semibold">Verification Workflow</h2>
        <ol className="list-decimal pl-5 text-sm text-gray-700 space-y-2">
          <li>Capture artifacts are written in parallel across nodes.</li>
          <li>Each record receives an independent SHA-256 hash (time ordered).</li>
          <li>Replication is validated at cluster level.</li>
          <li>Exports generate WAV + JSON/XML metadata packages.</li>
          <li>Authorized verification can be performed via REST endpoint and post-export checks.</li>
        </ol>
        <div className="text-xs text-gray-500">
          Deep implementation details are disclosed under controlled access.
        </div>
      </section>

      <div className="text-sm">
        Next:{" "}
        <a className="underline underline-offset-4" href={`/${locale}/engineering/time-integrity`}>
          Time Integrity
        </a>
      </div>
    </div>
  );
}
