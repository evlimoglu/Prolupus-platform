export default function TimeDeepDive() {
  return (
    <div className="space-y-12 max-w-3xl">
      <h1 className="text-3xl font-bold">Time Synchronization Deep Dive</h1>

      <p className="text-gray-600">
        Engineering analysis of protocol-independent timestamping and synchronization models.
      </p>

      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <p>
          Time reference is derived from GPS (external antenna), NTP and PTP.
          Transport protocol does not dictate timestamp origin.
        </p>
        <p>
          Operational drift tolerance target: ≤13 ms under synchronized conditions.
        </p>
        <p>
          Timestamp logic is separated from protocol parsing layers to prevent correlation errors.
        </p>
      </div>
    </div>
  );
}
