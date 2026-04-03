import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="w-full space-y-8">
      <section className="overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-100 via-amber-50 to-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-medium tracking-[0.2em] text-amber-700">
          SWEETCHAIN
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight">
          A Web3 membership, ordering, and traceability experience for dessert
          stores
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-700">
          This version focuses on in-store pickup, membership engagement, event
          reservations, and ingredient proof displays, using a local order flow
          first before expanding into wallet signatures and on-chain payments.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
          >
            Enter the shop
          </Link>
          <Link
            href="/traceability"
            className="rounded-full border border-orange-200 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-white/80"
          >
            View ingredient traceability
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Online ordering + in-store pickup",
            description:
              "From product browsing to cart flow and local order creation, this covers the everyday purchase journey for a physical dessert shop.",
          },
          {
            title: "MetaMask membership interactions",
            description:
              "After a wallet connects, members can view benefits, event badges, and future on-chain identity capabilities.",
          },
          {
            title: "Reservations and proof of ingredients",
            description:
              "Baking classes, tasting events, and core ingredient proofs all live within one unified brand experience.",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">Featured this week</h3>
            <p className="mt-2 text-zinc-700">
              These items showcase the dessert shop experience and currently
              support the base cart and checkout flow.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-amber-700 transition hover:text-amber-800"
          >
            View all products
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <article key={product.id} className="rounded-xl border p-3 shadow-sm">
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h4 className="font-semibold">{product.name}</h4>
              <p className="mt-1 text-sm text-zinc-600">{product.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-orange-50 px-2 py-1 text-xs text-amber-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-sm font-medium text-amber-700">
                HKD {product.priceHKD} / CNY {product.priceCNY}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
