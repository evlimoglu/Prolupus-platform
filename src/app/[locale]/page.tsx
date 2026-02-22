import type { Metadata } from "next";
import { SITE, isLocale, type Locale } from "@/lib/seo/site";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = (isLocale(params.locale)
    ? params.locale
    : SITE.defaultLocale) as Locale;

  return buildMetadata({
    locale,
    pathname: "/",
    title:
      "Prolupus | Engineering Distributed, Evidence-Grade Communication Platforms",
    description:
      "Horizontally scalable communication and recording infrastructures with protocol-independent timestamping, per-record cryptographic integrity and active-active cluster architectures.",
  });
}

export default function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = isLocale(params.locale)
    ? params.locale
    : SITE.defaultLocale;

  return (
    <div className="space-y-28">

      {/* HERO */}
      <section className="space-y-8 max-w-5xl">
        <h1 className="text-5xl font-bold tracking-tight leading-tight">
          Engineering distributed platforms
          <span className="text-gray-500"> for verifiable communication.</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl">
          Prolupus designs horizontally scalable communication and recording infrastructures
          with protocol-independent timestamping, per-record cryptographic integrity,
          and active-active cluster architectures.
        </p>

        <div className="flex gap-6 pt-4">
          <a
            href={`/${locale}/engineering/distributed-integrity`}
            className="border px-6 py-3 rounded-lg text-sm hover:bg-gray-50"
          >
            Explore Architecture
          </a>

          <a
            href={`/${locale}/resources`}
            className="border px-6 py-3 rounded-lg text-sm hover:bg-gray-50"
          >
            Read Publications
          </a>
        </div>
      </section>

      {/* ARCHITECTURE SNAPSHOT */}
      <section className="border-t pt-20 space-y-12">

        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold">
            Architecture Snapshot
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            The Prolupus architecture separates capture, timestamp,
            integrity and replication layers. Each recording is processed
            independently and verified under controlled authorization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-center text-xs text-gray-700">

          <div className="border rounded-xl px-6 py-5">
            Multi-Protocol Capture<br/>
            (SIP / P25 / TETRA / DMR)
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Active-Active<br/>
            Parallel Write
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Per-Record SHA-256 Hash
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            GPS / NTP / PTP Timestamp
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Cluster-Level Replication
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Controlled REST Verification
          </div>

        </div>

        <div className="text-xs text-gray-500 max-w-2xl leading-relaxed">
          Integrity artifacts (WAV + JSON/XML metadata) remain verifiable
          post-export under authorized third-party validation.
        </div>

      </section>

      {/* ENGINEERING PILLARS */}
      <section className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-lg font-semibold">Distributed Integrity</h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-3">
            Active-active parallel write clusters with per-record hashing
            and cluster-level redundancy.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Time Integrity</h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-3">
            Protocol-independent timestamp architecture synchronized via
            GPS, NTP and PTP.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Controlled Verification</h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-3">
            REST-based verification endpoint with post-export validation workflow.
          </p>
        </div>
      </section>

    </div>
  );
}
