export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-14">
      <div className="rounded-2xl border border-brand-green/15 bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-brand-green sm:text-4xl">Nous contacter</h1>
        <p className="mt-4 text-[#0b1a14]/80">
          Une question sur un produit, une commande ou une personnalisation ? Envoyez votre
          message via le formulaire ci-dessous.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-brand-green/15 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-brand-green">Formulaire de contact</h2>
        <form className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Prénom</label>
            <input
              type="text"
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre prénom"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Nom</label>
            <input
              type="text"
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre nom"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Email</label>
            <input
              type="email"
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="email@exemple.com"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Téléphone</label>
            <input
              type="tel"
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="+212 ..."
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-[#0b1a14]">Message</label>
            <textarea
              rows={5}
              className="w-full rounded border border-brand-green/20 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green"
              placeholder="Votre message..."
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="button"
              className="inline-flex rounded bg-brand-green px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Envoyer le message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
