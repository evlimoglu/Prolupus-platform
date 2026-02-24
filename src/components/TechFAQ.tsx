export default function TechFAQ({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  if (!items?.length) return null;

  return (
    <section className="mt-12 space-y-4">
      <h2 className="text-2xl font-semibold">Technical FAQ</h2>
      <div className="space-y-3">
        {items.map((x, i) => (
          <details key={i} className="card">
            <summary className="cursor-pointer font-semibold">{x.q}</summary>
            <div className="mt-3 text-sm opacity-85 leading-relaxed">{x.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
