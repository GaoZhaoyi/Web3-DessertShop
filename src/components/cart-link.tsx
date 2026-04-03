"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function CartLink() {
  const { totalQuantity } = useCart();

  return (
    <Link
      href="/shop/checkout"
      className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-2 text-sm text-zinc-700 transition hover:border-amber-300 hover:bg-amber-50"
    >
      <span>Cart</span>
      <span className="rounded-full bg-amber-600 px-2 py-0.5 text-xs font-medium text-white">
        {totalQuantity}
      </span>
    </Link>
  );
}
