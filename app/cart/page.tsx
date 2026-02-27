import Link from "next/link";

export default function CartPage() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-10 sm:py-14">
      <div className="rounded-2xl border border-brand-green/15 bg-white p-8 text-center">
        <h1 className="text-3xl font-bold text-brand-green">Panier</h1>
        <p className="mt-3 text-[#0b1a14]/75">
          Votre panier est vide pour le moment.
        </p>
        <Link
          href="/commande"
          className="mt-6 inline-flex rounded bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Finaliser la commande
        </Link>
      </div>
    </section>
  );
}
