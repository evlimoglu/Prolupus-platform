type Row = { key: string; value: string; note?: string };

export default function TechnicalTable({
  title = "Technical Summary",
  rows,
}: {
  title?: string;
  rows: Row[];
}) {
  if (!rows?.length) return null;

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/5">
            <tr>
              <th className="text-left font-semibold p-4 w-1/3">Parameter</th>
              <th className="text-left font-semibold p-4">Value</th>
              <th className="text-left font-semibold p-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.key}-${i}`} className="border-t border-white/10">
                <td className="p-4 font-medium">{r.key}</td>
                <td className="p-4 opacity-90">{r.value}</td>
                <td className="p-4 opacity-70">{r.note ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
