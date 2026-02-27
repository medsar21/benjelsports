"use client";

import Image from "next/image";
import { useCart } from "@/components/cart/CartProvider";

export default function CommandeCartSummary() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <p className="mt-4 rounded border border-dashed border-brand-green/25 bg-brand-offwhite px-4 py-3 text-sm text-[#0b1a14]/70">
        Aucun produit dans le panier pour le moment.
      </p>
    );
  }

  return (
    <div className="mt-4 rounded border border-brand-green/15 bg-brand-offwhite p-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-green">
        Produits sélectionnés
      </h2>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded bg-white">
              <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#0b1a14]">{item.name}</p>
              <p className="text-xs text-[#0b1a14]/70">Quantité : {item.quantity}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
