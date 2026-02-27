import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_META, getProductById, loadProducts } from "@/lib/catalog";
import ProductGallery from "@/components/catalog/ProductGallery";
import AddToCartButton from "@/components/cart/AddToCartButton";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const products = await loadProducts();
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {
      title: "Produit introuvable | Benjel Sport",
    };
  }

  return {
    title: `${product.name} | Benjel Sport`,
    description: `${product.name} - ${CATEGORY_META[product.categoryId].label}`,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const category = CATEGORY_META[product.categoryId];

  return (
    <div className="min-h-screen bg-white pt-12 sm:pt-14">
      <section className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-12 lg:px-8 lg:py-16">
        <Link
          href={`/shop#${product.categoryId}`}
          className="inline-flex items-center text-sm font-medium text-brand-green hover:underline"
        >
          Retour à la boutique
        </Link>

        <div className="mt-5 grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery name={product.name} images={product.images} />

          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-brand-green">{category.label}</p>
              <h1 className="mt-2 text-2xl font-bold text-[#0b1a14] sm:text-3xl md:text-4xl lg:text-5xl">
                {product.name}
              </h1>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-green">
                Détails du produit
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                <li>
                  <strong>Catégorie :</strong> {category.label}
                </li>
                <li>
                  <strong>Nombre de photos :</strong> {product.images.length}
                </li>
                <li>
                  <strong>Référence :</strong> {product.id}
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="h-4 w-4 rounded border-gray-300 text-brand-green focus:ring-brand-green"
              />
              <span className="text-sm text-gray-600">Produit officiel Benjel Sport</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <AddToCartButton
                id={`${product.id}-image-1`}
                name={product.name}
                image={product.images[0]}
              />
              <Link
                href={`/commande?produit=${encodeURIComponent(product.name)}`}
                className="inline-flex rounded bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Finaliser la commande
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
