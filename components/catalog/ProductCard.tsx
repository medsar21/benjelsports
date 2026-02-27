"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

type ProductCardProps = {
  cardId: string;
  productId: string;
  name: string;
  image: string;
  imageIndex: number;
  imageCount: number;
};

export default function ProductCard({
  cardId,
  productId,
  name,
  image,
  imageIndex,
  imageCount,
}: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="group w-full overflow-hidden rounded-lg bg-gray-100 text-left transition-all hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/produits/${productId}`} className="block">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-200">
          <Image
            src={image}
            alt={`${name} ${imageIndex}`}
            fill
            className="object-contain object-center p-4 transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      </Link>

      <div className="relative bg-white px-4 py-4">
        <h3 className="text-base font-bold leading-tight text-[#0b1a14] sm:text-lg">
          {name}
        </h3>
        <p className="mt-1 text-xs text-gray-500">
          Photo {imageIndex} / {imageCount}
        </p>
        <button
          type="button"
          onClick={() => addItem({ id: cardId, name, image })}
          className="mt-3 inline-flex rounded bg-[#ff4d4f] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white"
        >
          Ajouter
        </button>
      </div>
    </article>
  );
}
