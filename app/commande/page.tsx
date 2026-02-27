import Link from "next/link";
import CommandeCartSummary from "@/components/cart/CommandeCartSummary";

type CommandePageProps = {
  searchParams?: Promise<{ produit?: string | string[] }>;
};

export default async function CommandePage({ searchParams }: CommandePageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const productParam = Array.isArray(resolvedSearchParams.produit)
    ? resolvedSearchParams.produit[0]
    : resolvedSearchParams.produit;

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-10 sm:py-14">
      <div className="rounded-2xl border border-brand-green/15 bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-brand-green sm:text-4xl">
          Finaliser la commande
        </h1>
        <p className="mt-3 text-[#0b1a14]/80">
          Remplissez ce formulaire pour confirmer votre commande.
        </p>

        <CommandeCartSummary />

        <form className="mt-6 grid grid-cols-1 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Nom</label>
            <input
              type="text"
              required
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre nom"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Prénom</label>
            <input
              type="text"
              required
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre prénom"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Adresse</label>
            <input
              type="text"
              required
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre adresse complète"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">
              Numéro de téléphone
            </label>
            <input
              type="tel"
              required
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="+212 ..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Produit</label>
            <input
              type="text"
              defaultValue={productParam ?? ""}
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Nom du produit"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex rounded bg-brand-green px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Confirmer la commande
            </button>
            <Link
              href="/shop"
              className="inline-flex rounded border border-brand-green/30 bg-white px-5 py-2.5 text-sm font-semibold text-brand-green transition hover:border-brand-green"
            >
              Retour à la boutique
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
