export default function TimeIntegrity() {
  return (
    <div className="space-y-16">

      <h1 className="text-3xl font-bold">
        Prolupus Time Integrity Framework™
      </h1>

      <p className="text-lg text-gray-700 max-w-4xl">
        Multi-source synchronized timestamping with protocol-independent event
        recording and controlled drift tolerance.
      </p>

      <section>
        <h2 className="text-xl font-semibold">Multi-Source Synchronization</h2>
        <ul className="list-disc ml-6 mt-4 space-y-2">
          <li>External GPS antenna</li>
          <li>Network-based NTP</li>
          <li>IEEE 1588 PTP support</li>
          <li>Fallback hierarchy</li>
          <li>≤ 13 ms drift tolerance</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Protocol-Agnostic Timestamp Engine</h2>
        <p>
          Supports SIP, P25, TETRA, DMR, GSM and Analog communication streams
          with event-level stamping.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Audit & Verification</h2>
        <p>
          Export formats include WAV, JSON and XML with post-export
          verification support via authorized REST endpoint.
        </p>
      </section>

    </div>
  );
}