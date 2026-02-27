import Image from "next/image";
import Link from "next/link";
import { expandProductsToCards, getCategorySections } from "@/lib/catalog";
import ProductCard from "@/components/catalog/ProductCard";

export default async function Home() {
  const sections = (await getCategorySections()).map((section) => ({
    ...section,
    products: section.products.slice(0, 3),
    cards: expandProductsToCards(section.products.slice(0, 3)),
  }));

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-green">
            Boutique officielle
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-[#0b1a14] sm:text-4xl lg:text-5xl">
            Benjel Sport, boutique officielle des produits Airbenjel et Airbenjel 27
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#0b1a14]/75 sm:text-lg">
            Découvrez toute la collection officielle : maillots, tenues d&apos;entraînement,
            sport militaire, accessoires et éditions spéciales.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex rounded bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Voir la boutique
            </Link>
            <Link
              href="/about"
              className="inline-flex rounded border border-brand-green/30 bg-white px-5 py-3 text-sm font-semibold text-brand-green transition hover:border-brand-green"
            >
              À propos
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-green/15 bg-white">
          <Image
            src="/product/hero-7_1200x800.jpg"
            alt="Benjel Sport boutique officielle"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>

      <div className="mt-14 space-y-12">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-brand-green">{section.label}</h2>
                <p className="mt-1 text-sm text-[#0b1a14]/70">{section.description}</p>
              </div>
              <Link
                href={`/shop#${section.id}`}
                className="text-sm font-semibold text-brand-green hover:underline"
              >
                Voir plus
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.cards.map((card) => (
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
          </section>
        ))}
      </div>
    </section>
  );
}
