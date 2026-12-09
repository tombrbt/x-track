"use client";

// Tailwind Plus — Heroes / "Simple centered" (header), version sombre.
// Dialog Headless UI remplacé par un panneau en state React (mêmes classes).
import { useEffect, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Solution", href: "#points-cles" },
  { name: "Fonctionnalités", href: "#fonctionnalites" },
  { name: "Application", href: "#tablette" },
  // { name: "Données", href: "#databox" }, // section masquée pour l'instant
  { name: "FAQ", href: "#faq" },
];

/**
 * Défilement vers une section :
 * - si son contenu tient dans l'écran (sous la navbar), il est centré ;
 * - sinon, le début du contenu (après le padding de la section) arrive juste sous la navbar.
 */
function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  e.preventDefault();
  const navH = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
  const vh = window.innerHeight;
  const style = getComputedStyle(el);
  const pt = parseFloat(style.paddingTop) || 0;
  const pb = parseFloat(style.paddingBottom) || 0;
  const rect = el.getBoundingClientRect();
  const contentTop = rect.top + window.scrollY + pt;
  const contentH = rect.height - pt - pb;
  const visible = vh - navH;
  const top =
    contentH <= visible
      ? contentTop - navH - (visible - contentH) / 2
      : contentTop - navH - 32;
  // rAF : laisse le menu mobile se fermer (déblocage du scroll) avant de défiler
  requestAnimationFrame(() => window.scrollTo({ top: Math.max(0, top), behavior: "smooth" }));
  history.replaceState(null, "", href);
}

function Logo() {
  return (
    <a href="#top" className="-m-1.5 p-1.5">
      <span className="sr-only">X-TRACK</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src="/logo.png" className="h-7 w-auto" />
    </a>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Fond de la navbar dès qu'on quitte le haut de page (lisibilité)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermer avec Échap + bloquer le scroll quand le menu est ouvert
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-inter transition-colors duration-300 ${
        scrolled
          ? "bg-gray-900 backdrop-blur-lg ring-1 ring-white/10"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
        <div className="nav-in flex lg:flex-1" style={{ "--d": "0s" } as CSSProperties}>
          <Logo />
        </div>
        <div className="nav-in flex lg:hidden" style={{ "--d": "0.2s" } as CSSProperties}>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
          >
            <span className="sr-only">Ouvrir le menu</span>
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item, i) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              style={{ "--d": `${0.2 + i * 0.15}s` } as CSSProperties}
              className="nav-in relative font-semibold text-gray-300 transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:rounded-full after:bg-brand-bright after:transition-transform after:duration-300 after:ease-out hover:text-white hover:after:scale-x-100 focus-visible:text-white focus-visible:after:scale-x-100"
            >
              {item.name}
            </a>
          ))}
        </div>
        <div
          className="nav-in hidden lg:flex lg:flex-1 lg:justify-end"
          style={{ "--d": `${0.2 + navigation.length * 0.15}s` } as CSSProperties}
        >
          <a href="#contact" className="group font-semibold text-white transition-colors duration-200 hover:text-brand-bright">
            Demander une démo{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div role="dialog" aria-modal="true" className="lg:hidden">
          <div className="fixed inset-0 z-50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-200"
              >
                <span className="sr-only">Fermer le menu</span>
                <X aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        scrollToSection(e, item.href);
                      }}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/5"
                  >
                    Demander une démo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
