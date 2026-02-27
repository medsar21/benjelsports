"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  name: string;
  images: string[];
};

export default function ProductGallery({ name, images }: ProductGalleryProps) {
  const imageList = useMemo(
    () => (images.length > 0 ? images : ["/product/hero-5.png"]),
    [images]
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = Math.min(activeIndex, imageList.length - 1);
  const activeImage = imageList[safeIndex];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={activeImage}
          alt={name}
          fill
          className="object-contain object-center"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {imageList.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {imageList.slice(0, 4).map((image, index) => {
            const isActive = index === safeIndex;

            return (
              <button
                key={`${name}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`relative aspect-square w-full overflow-hidden rounded-lg border-2 bg-gray-100 transition-colors ${
                  isActive
                    ? "border-brand-green"
                    : "border-gray-200 hover:border-brand-green/50"
                }`}
                aria-label={`Afficher photo ${index + 1} de ${name}`}
              >
                <Image
                  src={image}
                  alt={`${name} ${index + 1}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 25vw, 12.5vw"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
