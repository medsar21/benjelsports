import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-brand-green/15 bg-brand-offwhite">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold text-brand-green">
          Benjel Sport
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium text-[#0b1a14]">
          <Link href="/">Accueil</Link>
          <Link href="#">Catalogue</Link>
          <Link href="#">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
