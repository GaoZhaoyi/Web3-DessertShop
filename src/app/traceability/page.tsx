const ingredients = [
  {
    name: "Matcha Powder",
    origin: "Shizuoka, Japan",
    proof: "0x8e2f...d901",
  },
  {
    name: "Cocoa Beans",
    origin: "Ecuador",
    proof: "0x9bc1...77fa",
  },
  {
    name: "Fresh Cream",
    origin: "New Zealand",
    proof: "0x55da...a0ce",
  },
];

export default function TraceabilityPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">INGREDIENT TRACEABILITY</p>
        <h1 className="text-3xl font-bold">Ingredient transparency zone</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          This page presents the origin, supplier context, and on-chain proof
          summary for core ingredients. Source files remain off-chain while key
          summaries and hashes are published for public verification.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {ingredients.map((item) => (
          <article key={item.name} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{item.name}</h2>
            <p className="mt-2 text-sm text-zinc-600">Origin: {item.origin}</p>
            <p className="mt-2 text-xs text-zinc-500">On-chain proof: {item.proof}</p>
            <p className="mt-3 text-sm text-zinc-600">
              This area can surface batch registration, supplier proof hashes,
              and inspection record summaries.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
