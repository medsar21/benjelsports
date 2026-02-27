export default function Footer() {
  return (
    <footer className="border-t border-brand-green/15 bg-brand-offwhite">
      <div className="mx-auto w-full max-w-6xl px-6 py-5 text-sm text-[#0b1a14]/80">
        <p>&copy; {new Date().getFullYear()} Benjel Sport. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
