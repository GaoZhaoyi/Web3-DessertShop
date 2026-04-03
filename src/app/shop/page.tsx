"use client";

import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { useCart } from "@/components/cart-provider";
import { products } from "@/data/products";

export default function ShopPage() {
  const { totalQuantity } = useCart();

  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-amber-700">SHOP</p>
            <h1 className="text-3xl font-bold">Dessert Shop</h1>
            <p className="mt-2 max-w-2xl text-zinc-700">
              Supports online ordering, in-store pickup, and dual-currency
              pricing. The current version already includes a basic cart and
              local order creation flow.
            </p>
          </div>
          <Link
            href="/shop/checkout"
            className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-orange-100"
          >
            Go to checkout, {totalQuantity} item{totalQuantity === 1 ? "" : "s"} selected
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <p className="text-xs text-zinc-500">{product.category}</p>
            <h2 className="mt-1 font-semibold">{product.name}</h2>
            <p className="mt-2 text-sm text-zinc-600">{product.description}</p>
            <p className="mt-2 font-medium text-amber-700">
              HKD {product.priceHKD} / CNY {product.priceCNY}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{product.stockLabel}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-800"
                >
                  {tag}
                </span>
              ))}
            </div>
            <AddToCartButton product={product} />
          </article>
        ))}
      </section>
    </div>
  );
}
