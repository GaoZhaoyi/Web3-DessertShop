"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/types/store";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [recentlyAdded, setRecentlyAdded] = useState(false);

  return (
    <button
      onClick={() => {
        addItem(product);
        setRecentlyAdded(true);
        window.setTimeout(() => setRecentlyAdded(false), 1200);
      }}
      className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white transition hover:bg-zinc-700"
    >
      {recentlyAdded ? "Added to cart" : "Add to cart"}
    </button>
  );
}
