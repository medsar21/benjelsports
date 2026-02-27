import { expandProductsToCards, getCategorySections } from "@/lib/catalog";
import ShopCatalog from "@/components/shop/ShopCatalog";

export default async function ShopPage() {
  const sections = (await getCategorySections()).map((section) => ({
    id: section.id,
    label: section.label,
    description: section.description,
    productsCount: section.products.length,
    cards: expandProductsToCards(section.products),
  }));

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:py-14">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-brand-green sm:text-4xl">Boutique Benjel Sport</h1>
        <p className="mt-3 text-base text-[#0b1a14]/80 sm:text-lg">
          Catalogue officiel des produits Airbenjel et Airbenjel 27.
        </p>
      </div>

      <ShopCatalog sections={sections} itemsPerPage={12} />
    </section>
  );
}
