"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

type NavItem = {
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/shop", label: "Boutique" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { items, totalItems, removeItem, clearCart } = useCart();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const cartPanelRef = useRef<HTMLDivElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const baseLinkClass =
    "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white";

  const isActivePath = useMemo(
    () => (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!isCartOpen) return;
      const target = event.target as Node;
      const clickInsidePanel = cartPanelRef.current?.contains(target);
      const clickOnButton = cartButtonRef.current?.contains(target);
      if (!clickInsidePanel && !clickOnButton) {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [isCartOpen]);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isMobileOpen]);

  return (
    <motion.header
      initial={false}
      animate={{
        boxShadow: isScrolled
          ? "0 10px 28px rgba(11, 26, 20, 0.12)"
          : "0 0 0 rgba(11, 26, 20, 0)",
        backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
      }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-brand-green/10 bg-white/90"
    >
      <nav aria-label="Navigation principale" className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={false}
          animate={{ height: isScrolled ? 64 : 80 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]"
        >
          <Link
            href="/"
            aria-label="Aller à la page d'accueil Benjel Sport"
            className="rounded-md text-xl font-bold tracking-tight text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white md:justify-self-start"
          >
            Benjel Sport
          </Link>

          <div className="hidden items-center gap-1 md:flex md:justify-self-center">
            {navItems.map((item) => {
              const isActive = isActivePath(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={`Aller à ${item.label}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`${baseLinkClass} ${
                    isActive
                      ? "bg-brand-green/10 text-brand-green"
                      : "text-[#0b1a14] hover:bg-brand-green/5 hover:text-brand-green"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 md:justify-self-end">
            <button
              ref={cartButtonRef}
              type="button"
              aria-label="Ouvrir le panier"
              onClick={() => setIsCartOpen((prev) => !prev)}
              className="relative inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-brand-green/20 bg-white px-2 text-lg transition hover:bg-brand-green/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <span aria-hidden="true">🛒</span>
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-brand-green px-1.5 text-[10px] font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={isMobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu-panel"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-green transition-colors hover:bg-brand-green/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white md:hidden"
            >
              <div className="relative h-4 w-5">
                <motion.span
                  animate={isMobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current"
                />
                <motion.span
                  animate={isMobileOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current"
                />
                <motion.span
                  animate={isMobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="absolute left-0 top-3.5 h-0.5 w-5 rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {isCartOpen && (
            <motion.div
              ref={cartPanelRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute right-0 top-[calc(100%+10px)] z-[70] w-[min(92vw,360px)] overflow-hidden rounded-xl border border-brand-green/15 bg-white shadow-2xl"
            >
              <div className="border-b border-brand-green/10 px-4 py-3">
                <p className="text-sm font-semibold text-[#0b1a14]">Panier</p>
              </div>

              {items.length === 0 ? (
                <p className="px-4 py-6 text-sm text-[#0b1a14]/70">Aucun produit sélectionné.</p>
              ) : (
                <div className="max-h-72 overflow-y-auto px-4 py-3">
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item.id} className="flex items-center gap-3">
                        <div className="relative h-12 w-12 overflow-hidden rounded bg-gray-100">
                          <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#0b1a14]">{item.name}</p>
                          <p className="text-xs text-[#0b1a14]/60">Quantité: {item.quantity}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          Retirer
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2 border-t border-brand-green/10 px-4 py-3">
                <Link
                  href="/commande"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex rounded bg-brand-green px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Finaliser la commande
                </Link>
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex rounded border border-brand-green/25 bg-white px-4 py-2 text-sm font-semibold text-brand-green transition hover:border-brand-green"
                  >
                    Vider le panier
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="fixed inset-0 z-[60] bg-[#0b1a14]/40 md:hidden"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          >
            <motion.div
              id="mobile-menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu mobile"
              initial={{ x: 48, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 48, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col border-l border-brand-green/10 bg-white p-5 pt-6 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-base font-semibold text-brand-green">Benjel Sport</span>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Fermer le menu mobile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-brand-green transition-colors hover:bg-brand-green/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <span className="text-xl leading-none" aria-hidden="true">
                    ×
                  </span>
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = isActivePath(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      aria-label={`Aller à ${item.label}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`${baseLinkClass} w-full justify-between rounded-xl px-4 py-3 ${
                        isActive
                          ? "bg-brand-green/10 text-brand-green"
                          : "text-[#0b1a14] hover:bg-brand-green/5 hover:text-brand-green"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
