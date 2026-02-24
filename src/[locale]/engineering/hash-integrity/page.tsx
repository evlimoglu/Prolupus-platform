export default function HashDeepDive() {
  return (
    <div className="space-y-12 max-w-3xl">
      <h1 className="text-3xl font-bold">Per-Record Hash Integrity Model</h1>

      <p className="text-gray-600">
        Cryptographic integrity model based on independent SHA-256 fingerprints.
      </p>

      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <p>
          Each recording artifact receives an independent SHA-256 hash.
        </p>
        <p>
          Hashes are stored separately but time-ordered under synchronized timestamp reference.
        </p>
        <p>
          Export validation can be performed under authorized verification endpoints.
        </p>
      </div>
    </div>
  );
}
