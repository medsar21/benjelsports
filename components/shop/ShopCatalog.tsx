"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/catalog/ProductCard";
import type { CategoryId, ProductCardItem } from "@/lib/catalog";

type ShopSection = {
  id: CategoryId;
  label: string;
  description: string;
  cards: ProductCardItem[];
  productsCount: number;
};

type ShopCatalogProps = {
  sections: ShopSection[];
  itemsPerPage?: number;
};

export default function ShopCatalog({ sections, itemsPerPage = 12 }: ShopCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryId>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCards = useMemo(() => {
    if (selectedCategory === "all") {
      return sections.flatMap((section) => section.cards);
    }

    const section = sections.find((entry) => entry.id === selectedCategory);
    return section ? section.cards : [];
  }, [sections, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const paginatedCards = filteredCards.slice(startIndex, startIndex + itemsPerPage);

  const selectedLabel =
    selectedCategory === "all"
      ? "Toutes les categories"
      : sections.find((entry) => entry.id === selectedCategory)?.label ?? "Categorie";

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory("all");
            setCurrentPage(1);
          }}
          className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
            selectedCategory === "all"
              ? "border-brand-green bg-brand-green text-white"
              : "border-brand-green/25 bg-white text-brand-green hover:border-brand-green"
          }`}
        >
          Toutes les categories ({sections.reduce((sum, section) => sum + section.productsCount, 0)})
        </button>

        {sections.map((section) => {
          const isActive = selectedCategory === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                setSelectedCategory(section.id);
                setCurrentPage(1);
              }}
              className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                isActive
                  ? "border-brand-green bg-brand-green text-white"
                  : "border-brand-green/25 bg-white text-brand-green hover:border-brand-green"
              }`}
            >
              {section.label} ({section.productsCount})
            </button>
          );
        })}
      </div>

      <div>
        <p className="text-sm text-[#0b1a14]/70">
          Filtre: <span className="font-semibold text-[#0b1a14]">{selectedLabel}</span> -{" "}
          {filteredCards.length} carte{filteredCards.length > 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {paginatedCards.map((card) => (
          <ProductCard
            key={card.cardId}
            cardId={card.cardId}
            productId={card.productId}
            name={card.name}
            image={card.image}
            imageIndex={card.imageIndex}
            imageCount={card.imageCount}
          />
        ))}
      </div>

      {filteredCards.length === 0 && (
        <p className="rounded-lg border border-brand-green/15 bg-white px-4 py-6 text-center text-sm text-[#0b1a14]/70">
          Aucun produit disponible pour cette categorie.
        </p>
      )}

      {filteredCards.length > itemsPerPage && (
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
          onClick={() => setCurrentPage(Math.max(1, safeCurrentPage - 1))}
          disabled={safeCurrentPage === 1}
            className="rounded border border-brand-green/25 bg-white px-4 py-2 text-sm font-semibold text-brand-green transition enabled:hover:border-brand-green disabled:cursor-not-allowed disabled:opacity-40"
          >
            Precedent
          </button>

          <span className="text-sm font-medium text-[#0b1a14]">
            Page {safeCurrentPage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1))}
            disabled={safeCurrentPage === totalPages}
            className="rounded border border-brand-green/25 bg-white px-4 py-2 text-sm font-semibold text-brand-green transition enabled:hover:border-brand-green disabled:cursor-not-allowed disabled:opacity-40"
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
}
