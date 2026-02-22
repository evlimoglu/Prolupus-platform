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

      {/* PREMIUM HERO */}
      <section className="grid lg:grid-cols-12 gap-12 items-start">

        {/* LEFT */}
        <div className="lg:col-span-8 space-y-8">

          <div className="flex flex-wrap gap-2">
            <span className="text-xs border rounded-full px-3 py-1 text-gray-700">
              Evidence-Grade Infrastructure
            </span>
            <span className="text-xs border rounded-full px-3 py-1 text-gray-700">
              Active-Active Parallel Write
            </span>
            <span className="text-xs border rounded-full px-3 py-1 text-gray-700">
              Protocol-Independent Timestamping
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Engineering distributed platforms
            <span className="text-gray-500"> for verifiable communication.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl leading-relaxed">
            Prolupus designs horizontally scalable communication and recording infrastructures
            with controlled verification, per-record cryptographic integrity,
            and multi-source time synchronization (GPS / NTP / PTP).
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`/${locale}/engineering/distributed-integrity`}
              className="rounded-lg border px-6 py-3 text-sm hover:bg-gray-50"
            >
              Explore Architecture
            </a>

            <a
              href={`/${locale}/engineering/time-integrity`}
              className="rounded-lg border px-6 py-3 text-sm hover:bg-gray-50"
            >
              Time Integrity Framework
            </a>

            <a
              href={`/${locale}/resources`}
              className="rounded-lg px-6 py-3 text-sm bg-gray-900 text-white hover:opacity-90"
            >
              Read Publications
            </a>
          </div>

        </div>

        {/* RIGHT METRICS PANEL */}
        <aside className="lg:col-span-4 border rounded-2xl p-6 space-y-6">

          <div className="space-y-1">
            <div className="text-xs text-gray-500">Operational Signals</div>
            <div className="text-sm font-semibold">
              Engineering Metrics (Public)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="border rounded-xl p-4">
              <div className="text-xs text-gray-500">Drift Tolerance</div>
              <div className="text-2xl font-semibold mt-1">≤13 ms</div>
            </div>

            <div className="border rounded-xl p-4">
              <div className="text-xs text-gray-500">Integrity</div>
              <div className="text-2xl font-semibold mt-1">SHA-256</div>
            </div>

            <div className="border rounded-xl p-4">
              <div className="text-xs text-gray-500">Timestamp</div>
              <div className="text-2xl font-semibold mt-1">GPS / NTP / PTP</div>
            </div>

            <div className="border rounded-xl p-4">
              <div className="text-xs text-gray-500">Verification</div>
              <div className="text-2xl font-semibold mt-1">REST</div>
            </div>

          </div>

          <div className="text-xs text-gray-500 leading-relaxed">
            Integrity artifacts (WAV + JSON/XML metadata) remain verifiable
            post-export under role-based authorization.
          </div>

        </aside>

      </section>

      {/* ARCHITECTURE SNAPSHOT */}
      <section className="border-t pt-20 space-y-12">

        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-semibold">
            Architecture Snapshot
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Independent capture, hashing, timestamping and replication layers
            ensure deterministic ordering and controlled validation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-center text-xs text-gray-700">

          <div className="border rounded-xl px-6 py-5">
            Multi-Protocol Capture
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Active-Active Parallel Write
          </div>

          <div className="text-gray-400">→</div>

          <div className="border rounded-xl px-6 py-5">
            Per-Record SHA-256 Hash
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

      </section>

      {/* CORE PLATFORMS */}
      <section className="border-t pt-16 space-y-10">
        <h2 className="text-2xl font-semibold">Core Platforms</h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="border rounded-2xl p-7">
            <div className="text-xs text-gray-500">Platform</div>
            <div className="text-lg font-semibold mt-1">PROLUPUS DRS</div>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Distributed radio recording platform engineered for evidence-grade
              integrity, synchronized timestamping and controlled verification workflows.
            </p>
          </div>

          <div className="border rounded-2xl p-7">
            <div className="text-xs text-gray-500">Platform</div>
            <div className="text-lg font-semibold mt-1">PLUSQORE</div>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Mission-critical push-to-talk and dispatch ecosystem with dual
              commercial model (perpetual licensing or hardware + SaaS).
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
