const ingredients = [
  {
    name: "抹茶粉",
    origin: "日本静冈",
    proof: "0x8e2f...d901",
  },
  {
    name: "可可豆",
    origin: "厄瓜多尔",
    proof: "0x9bc1...77fa",
  },
  {
    name: "淡奶油",
    origin: "新西兰",
    proof: "0x55da...a0ce",
  },
];

export default function TraceabilityPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">INGREDIENT TRACEABILITY</p>
        <h1 className="text-3xl font-bold">原料溯源透明区</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          展示核心原料的来源、供应商和链上证明摘要。原始文件保留在链下，关键摘要和哈希写入链上用于公开验证。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {ingredients.map((item) => (
          <article key={item.name} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{item.name}</h2>
            <p className="mt-2 text-sm text-zinc-600">产地：{item.origin}</p>
            <p className="mt-2 text-xs text-zinc-500">链上证明：{item.proof}</p>
            <p className="mt-3 text-sm text-zinc-600">
              可用于展示批次登记、供应商证明哈希和检测记录摘要。
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
