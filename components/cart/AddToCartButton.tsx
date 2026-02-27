"use client";

import { useCart } from "@/components/cart/CartProvider";

type AddToCartButtonProps = {
  id: string;
  name: string;
  image: string;
};

export default function AddToCartButton({ id, name, image }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem({ id, name, image })}
      className="inline-flex rounded bg-[#ff4d4f] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
    >
      Ajouter au panier
    </button>
  );
}
